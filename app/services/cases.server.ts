import {
  listingFromSubmission,
  listingToRow,
  rowToListing,
  createdAtSortKey,
  toPublic,
  type ContactReveal,
  type Listing,
  type PublicListing,
  type Submission,
} from "../models/listing";

const SHEET_RANGE = "Listings!A:W";
const CACHE_KEY = new Request("https://kaseform.internal/listings");
const CACHE_VERSION_HEADER = "x-kaseform-listings-hash";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const TEST_TURNSTILE_SECRET = "1x0000000000000000000000000000000AA";

type SheetEnv = Pick<
  Env,
  | "GOOGLE_SERVICE_ACCOUNT_EMAIL"
  | "GOOGLE_PRIVATE_KEY"
  | "GOOGLE_SHEET_ID"
  | "TURNSTILE_SECRET_KEY"
  | "SITE_URL"
>;

let cachedAccessToken: { token: string; expiresAt: number } | null = null;

export function normalizePrivateKey(key: string): string {
  return key.replace(/\\n/g, "\n").replace(/^"+|"+$/g, "").trim();
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function jsonToBase64Url(value: unknown): string {
  return bytesToBase64Url(new TextEncoder().encode(JSON.stringify(value)));
}

function pemToPkcs8(pem: string): ArrayBuffer {
  const b64 = pem.replace(/-----BEGIN [^-]+-----/g, "").replace(/-----END [^-]+-----/g, "").replace(/\s+/g, "");
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

async function signJwt(email: string, privateKeyPem: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${jsonToBase64Url({ alg: "RS256", typ: "JWT" })}.${jsonToBase64Url({
    iss: email,
    scope: SHEETS_SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  })}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToPkcs8(normalizePrivateKey(privateKeyPem)),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsigned),
  );
  return `${unsigned}.${bytesToBase64Url(new Uint8Array(signature))}`;
}

async function getAccessToken(env: SheetEnv): Promise<string> {
  if (cachedAccessToken && cachedAccessToken.expiresAt > Date.now() + 60_000) {
    return cachedAccessToken.token;
  }
  const assertion = await signJwt(env.GOOGLE_SERVICE_ACCOUNT_EMAIL, env.GOOGLE_PRIVATE_KEY);
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const payload = await response.json() as { access_token?: string; expires_in?: number; error?: string };
  if (!response.ok || !payload.access_token) {
    throw new Error(`Google token request failed (${response.status})`);
  }
  cachedAccessToken = {
    token: payload.access_token,
    expiresAt: Date.now() + (payload.expires_in ?? 3600) * 1000,
  };
  return payload.access_token;
}

async function sheetsFetch(env: SheetEnv, path: string, init?: RequestInit): Promise<Response> {
  const token = await getAccessToken(env);
  const headers = new Headers(init?.headers);
  headers.set("Authorization", `Bearer ${token}`);
  return fetch(`https://sheets.googleapis.com/v4/spreadsheets/${env.GOOGLE_SHEET_ID}${path}`, {
    ...init,
    headers,
  });
}

function defaultCache(): Cache {
  return (caches as CacheStorage & { default: Cache }).default;
}

let listingsFetchInFlight: Promise<string[][]> | null = null;

async function hashSheetValues(values: string[][]): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(values)),
  );
  return bytesToBase64Url(new Uint8Array(digest));
}

async function readCachedSheetRows(cache: Cache): Promise<{ values: string[][]; hash: string } | null> {
  const cached = await cache.match(CACHE_KEY);
  if (!cached) return null;
  const payload = await cached.json() as { values?: string[][] };
  const hash = cached.headers.get(CACHE_VERSION_HEADER) ?? "";
  return { values: payload.values ?? [], hash };
}

async function fetchSheetRowsFromGoogle(env: SheetEnv): Promise<string[][]> {
  const response = await sheetsFetch(env, `/values/${encodeURIComponent(SHEET_RANGE)}`);
  if (!response.ok) {
    throw new Error(`Google Sheets read failed (${response.status})`);
  }
  const payload = await response.json() as { values?: string[][] };
  return payload.values ?? [];
}

async function readSheetRowsUncached(env: SheetEnv): Promise<string[][]> {
  const cache = defaultCache();
  let values: string[][];

  try {
    values = await fetchSheetRowsFromGoogle(env);
  } catch (error) {
    const cached = await readCachedSheetRows(cache);
    if (cached) return cached.values;
    throw error;
  }

  const hash = await hashSheetValues(values);
  const cached = await readCachedSheetRows(cache);
  if (cached?.hash === hash) {
    return cached.values;
  }

  await cache.put(
    CACHE_KEY,
    new Response(JSON.stringify({ values }), {
      headers: {
        "Content-Type": "application/json",
        [CACHE_VERSION_HEADER]: hash,
      },
    }),
  );
  return values;
}

async function readSheetRows(env: SheetEnv): Promise<string[][]> {
  if (!listingsFetchInFlight) {
    listingsFetchInFlight = readSheetRowsUncached(env).finally(() => {
      listingsFetchInFlight = null;
    });
  }
  return listingsFetchInFlight;
}

async function invalidateListingsCache(): Promise<void> {
  await defaultCache().delete(CACHE_KEY);
}

function parseListings(rows: string[][]): Listing[] {
  return rows.slice(1).map(rowToListing).filter((listing): listing is Listing => listing !== null);
}

export async function getApprovedListings(env: SheetEnv): Promise<PublicListing[]> {
  const listings = parseListings(await readSheetRows(env));
  return listings
    .filter((listing) => listing.status === "approved")
    .map(toPublic)
    .sort((a, b) => createdAtSortKey(b.created_at) - createdAtSortKey(a.created_at));
}

export async function getApprovedListingBySlug(env: SheetEnv, slug: string): Promise<PublicListing | null> {
  const listings = await getApprovedListings(env);
  return listings.find((listing) => listing.slug === slug) ?? null;
}

export async function getApprovedContact(env: SheetEnv, slug: string): Promise<ContactReveal | null> {
  const listings = parseListings(await readSheetRows(env));
  const listing = listings.find((item) => item.slug === slug && item.status === "approved");
  if (!listing?.contact_info || listing.type === "student") return null;
  return { type: listing.contact_info_type, info: listing.contact_info };
}

export async function appendPendingListing(env: SheetEnv, submission: Submission, id: string): Promise<Listing> {
  const listing = listingFromSubmission(submission, id, new Date().toISOString());
  const response = await sheetsFetch(
    env,
    `/values/${encodeURIComponent(SHEET_RANGE)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        range: SHEET_RANGE,
        majorDimension: "ROWS",
        values: [listingToRow(listing)],
      }),
    },
  );
  if (!response.ok) {
    throw new Error(`Google Sheets append failed (${response.status})`);
  }
  await invalidateListingsCache();
  return listing;
}

export async function verifyTurnstile(
  env: SheetEnv,
  token: string,
  remoteIp: string | null,
  expectedAction: string,
): Promise<boolean> {
  if (!token) return false;
  // Always-pass test secrets currently accept any non-empty token, so require the dummy token locally.
  if (env.TURNSTILE_SECRET_KEY === TEST_TURNSTILE_SECRET && token !== "XXXX.DUMMY.TOKEN.XXXX") {
    return false;
  }
  const body = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token,
  });
  if (remoteIp) body.set("remoteip", remoteIp);

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) return false;
  const result = await response.json() as {
    success?: boolean;
    action?: string;
    hostname?: string;
  };
  if (result.success !== true) return false;

  // Dummy test keys always report hostname example.com and omit action.
  if (env.TURNSTILE_SECRET_KEY === TEST_TURNSTILE_SECRET) {
    return true;
  }

  if (result.action !== expectedAction) return false;
  const allowedHosts = new Set(
    ["localhost", "127.0.0.1", hostnameFromSiteUrl(env.SITE_URL)].filter(Boolean),
  );
  return Boolean(result.hostname && allowedHosts.has(result.hostname));
}

function hostnameFromSiteUrl(siteUrl: string): string {
  try {
    return new URL(siteUrl).hostname;
  } catch {
    return "";
  }
}
