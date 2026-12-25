import { z } from "zod";

export const LISTING_TYPES = ["student", "full-time tutor", "part-time tutor"] as const;
export const STATUSES = ["pending", "approved", "closed"] as const;
export const MODES = ["線上 1對1", "線上小組", "1對1 不上門", "1對1 上門", "小組補習", "補習社小班"] as const;
export const DISTRICTS = ["中西區", "東區", "南區", "灣仔", "油尖旺", "深水埗", "九龍城", "黃大仙", "觀塘", "葵青", "荃灣", "屯門", "元朗", "北區", "大埔", "沙田", "西貢", "離島"] as const;

// Order matches spreadsheet columns A to P
export const COLUMNS = [
  "id", "slug", "type", "status", "title", "subject",
  "level", "mode", "budget", "district", "location", "rate", "description", "contact_info", "last_active", "created_at",
] as const;

const text = z.string().trim();
const keyword = text.toLowerCase(); // forgives "Approved " typed by hand

export const ListingSchema = z.object({
  id: text.min(1),
  slug: text.min(1),
  type: keyword.pipe(z.enum(LISTING_TYPES)),
  status: keyword.pipe(z.enum(STATUSES)),
  title: text.min(1),
  subject: text,
  level: text,
  mode: keyword.pipe(z.enum(MODES)),
  budget: text,
  district: keyword.pipe(z.enum(DISTRICTS)),
  location: text,
  rate: text,
  description: text,
  contact_info: text,
  last_active: text,
  created_at: text,
});

export type Listing = z.infer<typeof ListingSchema>;
export type ListingType = Listing["type"];
export type PublicListing = Omit<Listing, "contact_info" | "status" | "last_active">;

export const SubmissionSchema = z.object({
  type: z.enum(LISTING_TYPES),
  title: text.min(10, "Use at least 10 characters").max(120),
  subject: text.min(2).max(50),
  level: text.min(1).max(50),
  mode: z.enum(MODES),
  budget: text.max(50),
  district: z.enum(DISTRICTS),
  location: text.min(2).max(80),
  rate: text.max(50),
  description: text.min(30, "Use at least 30 characters").max(2000),
  contact_info: text.min(5).max(100),
}).superRefine((value, ctx) => {
  if (value.type === "student" && value.budget.length < 1) {
    ctx.addIssue({ code: "custom", path: ["budget"], message: "Enter a budget" });
  }
  if (value.type !== "student" && value.rate.length < 1) {
    ctx.addIssue({ code: "custom", path: ["rate"], message: "Enter an hourly rate" });
  }
});
export type Submission = z.infer<typeof SubmissionSchema>;

export function rowToListing(row: string[]): Listing | null {
  // Sheets omits trailing empty cells, hence the ?? ""
  const record = Object.fromEntries(COLUMNS.map((name, i) => [name, row[i] ?? ""]));
  const result = ListingSchema.safeParse(record);
  return result.success ? result.data : null;
}

export function listingToRow(listing: Listing): string[] {
  return COLUMNS.map((name) => listing[name]);
}

// An allowlist: a new private column stays private unless you add it here
export function toPublic(l: Listing): PublicListing {
  return {
    id: l.id, slug: l.slug, type: l.type, title: l.title, subject: l.subject,
    level: l.level, mode: l.mode, budget: l.budget, district: l.district, location: l.location, rate: l.rate,
    description: l.description, created_at: l.created_at,
  };
}

export function slugify(type: ListingType, id: string): string {
  if (type === "student") {
    return `student-${id}`;
  }
  return `tutor-${id}`;
}

export function listingFromSubmission(submission: Submission, id: string, now: string): Listing {
  const budget = submission.budget || submission.rate;
  const rate = submission.rate || submission.budget;
  return {
    id,
    slug: slugify(submission.type, id),
    type: submission.type,
    status: "pending",
    title: submission.title,
    subject: submission.subject,
    level: submission.level,
    mode: submission.mode,
    budget,
    district: submission.district,
    location: submission.location,
    rate,
    description: submission.description,
    contact_info: submission.contact_info,
    last_active: now,
    created_at: now,
  };
}
