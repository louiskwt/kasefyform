import { z } from "zod";

export const LISTING_TYPES = ["student", "full-time tutor", "part-time tutor"] as const;
export const STATUSES = ["pending", "approved", "closed"] as const;
export const MODES = ["線上 1對1", "線上小組", "1對1 不上門", "1對1 上門", "小組補習", "補習社小班"] as const;
export const DISTRICTS = ["中西區", "東區", "南區", "灣仔", "油尖旺", "深水埗", "九龍城", "黃大仙", "觀塘", "葵青", "荃灣", "屯門", "元朗", "北區", "大埔", "沙田", "西貢", "離島"] as const;
export const CONTACT_INFO_TYPES = ["WhatsApp", "Instagram", "Threads", "WeChat"] as const;
export const DATE_AVAILABLE_TYPES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export const TIME_SLOTS = ["00:00", "01:00", "02:00", "03:00", "04:00", "05:00", "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"] as const;
export const SUBJECT_TYPES = ["高中DSE英文", "高中DSE中文", "高中DSE數學", "高中DSE物理", "高中DSE化學", "高中DSE M1", "高中DSE M2", "高中DSE生物", "高中DSE中史", "高中DSE世界歷史", "高中DSE地理", "高中DSE經濟", "高中DSE英國文學", "高中DSE其他科目", "初中DSE英文", "初中DSE中文", "初中DSE數學", "初中DSE通識", "初中DSE其他科目", "小學全科", "小學英文", "小學中文", "小學數學", "小學其他科目", "IELTS", "SAT", "其他科目"] as const;
export const LEVEL_TYPES = ["初中", "高中", "大學", "其他"] as const;

// Order matches spreadsheet column order (keep in sync with ListingSchema)
export const COLUMNS = [
  "id", "slug", "type", "status", "title", "subject", "other_subjects", "level", "other_levels",
  "mode", "budget", "district", "location", "rate", "description", "contact_info", "contact_info_type", "date_available", "time_slot", "last_active", "created_at",
] as const;

const text = z.string().trim();
const keyword = text.toLowerCase(); // forgives "Approved " typed by hand

export const ListingSchema = z.object({
  id: text.min(1),
  slug: text.min(1),
  type: keyword.pipe(z.enum(LISTING_TYPES)),
  status: keyword.pipe(z.enum(STATUSES)),
  title: text.min(1),
  subject: text.pipe(z.enum(SUBJECT_TYPES)),
  other_subjects: text,
  level: text.pipe(z.enum(LEVEL_TYPES)),
  other_levels: text,
  mode: keyword.pipe(z.enum(MODES)),
  budget: text,
  district: keyword.pipe(z.enum(DISTRICTS)),
  location: text,
  rate: text,
  description: text,
  contact_info: text,
  contact_info_type: text.pipe(z.enum(CONTACT_INFO_TYPES)),
  date_available: text.pipe(z.enum(DATE_AVAILABLE_TYPES)),
  time_slot: text.pipe(z.enum(TIME_SLOTS)),
  last_active: text,
  created_at: text,
});

export type Listing = z.infer<typeof ListingSchema>;
export type ListingType = Listing["type"];
export type PublicListing = Omit<Listing, "contact_info" | "status" | "last_active">;

export const SubmissionSchema = z.object({
  type: z.enum(LISTING_TYPES),
  title: text.min(10, "Use at least 10 characters").max(120),
  subject: z.enum(SUBJECT_TYPES),
  other_subjects: text.min(2).max(50),
  level: z.enum(LEVEL_TYPES),
  other_levels: text.min(2).max(50),
  mode: z.enum(MODES),
  budget: text.max(50),
  district: z.enum(DISTRICTS),
  location: text.min(2).max(80),
  rate: text.max(50),
  description: text.min(30, "Use at least 30 characters").max(2000),
  contact_info: text.min(5).max(100),
  contact_info_type: z.enum(CONTACT_INFO_TYPES).default("WhatsApp"),
  date_available: z.enum(DATE_AVAILABLE_TYPES).default("Monday"),
  time_slot: z.enum(TIME_SLOTS).default("09:00"),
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
    id: l.id, slug: l.slug, type: l.type, title: l.title, subject: l.subject, other_subjects: l.other_subjects,
    level: l.level, other_levels: l.other_levels, mode: l.mode, budget: l.budget, district: l.district, location: l.location, rate: l.rate,
    description: l.description, contact_info_type: l.contact_info_type, date_available: l.date_available, time_slot: l.time_slot, created_at: l.created_at,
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
    subject: submission.subject as typeof SUBJECT_TYPES[number],
    other_subjects: submission.other_subjects || "",
    level: submission.level,
    other_levels: submission.other_levels || "",
    mode: submission.mode,
    budget,
    district: submission.district,
    location: submission.location,
    rate,
    description: submission.description,
    contact_info: submission.contact_info,
    contact_info_type: submission.contact_info_type,
    date_available: submission.date_available,
    time_slot: submission.time_slot,
    last_active: now,
    created_at: now,
  };
}
