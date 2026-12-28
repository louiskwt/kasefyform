import { data, useActionData } from "react-router";
import { customAlphabet } from "nanoid";
import { SiteChrome } from "../components/SiteChrome";
import { SubmitForm } from "../components/SubmitForm";
import { copy } from "../copy/zh-HK";
import { SubmissionSchema } from "../models/listing";
import { cloudflareContext } from "../context";
import { appendPendingListing, verifyTurnstile } from "../services/cases.server";
import type { Route } from "./+types/submit";

const makeId = customAlphabet("0123456789abcdefghijklmnopqrstuvwxyz", 6);

function readAll(form: FormData, key: string): string[] {
  return form.getAll(key).map((value) => String(value).trim()).filter(Boolean);
}

export function meta() {
  return [
    { title: copy.meta.submitTitle },
    { name: "robots", content: "noindex" },
  ];
}

export async function loader({ context }: Route.LoaderArgs) {
  return { siteKey: context.get(cloudflareContext).env.TURNSTILE_SITE_KEY };
}

export async function action({ context, request }: Route.ActionArgs) {
  const form = await request.formData();
  if (String(form.get("website") ?? "").trim()) {
    return data({ ok: true, pending: true });
  }

  const parsed = SubmissionSchema.safeParse({
    type: form.get("type"),
    title: form.get("title"),
    subject: readAll(form, "subject"),
    other_subjects: form.get("other_subjects") ?? "",
    level: readAll(form, "level"),
    other_levels: form.get("other_levels") ?? "",
    mode: readAll(form, "mode"),
    budget: form.get("budget") ?? "",
    district: readAll(form, "district"),
    location: form.get("location") ?? "",
    rate: form.get("rate") ?? "",
    description: form.get("description") ?? "",
    contact_info: form.get("contact_info"),
    contact_info_type: form.get("contact_info_type"),
    gender: form.get("gender"),
    availability: form.get("availability"),
    duration_hours: form.get("duration_hours"),
    duration_minutes: form.get("duration_minutes"),
  });
  if (!parsed.success) {
    return data({ ok: false, errors: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const token = String(form.get("cf-turnstile-response") ?? "");
  const ip = request.headers.get("CF-Connecting-IP");
  const turnstileOk = await verifyTurnstile(context.get(cloudflareContext).env, token, ip, "submit");
  if (!turnstileOk) {
    return data({ ok: false, errors: { form: [copy.form.errors.turnstile] } }, { status: 400 });
  }

  await appendPendingListing(context.get(cloudflareContext).env, parsed.data, makeId());
  return data({ ok: true, pending: true });
}

export default function SubmitPage({ loaderData }: Route.ComponentProps) {
  const actionData = useActionData<typeof action>();
  const errors = actionData && "errors" in actionData ? actionData.errors : undefined;
  const ok = Boolean(actionData && "ok" in actionData && actionData.ok);

  return (
    <SiteChrome withClose hideFooter compactBrand wide>
      <SubmitForm siteKey={loaderData.siteKey} errors={errors} ok={ok} />
    </SiteChrome>
  );
}