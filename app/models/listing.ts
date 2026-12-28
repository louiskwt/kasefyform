import { z } from "zod";

export const LISTING_TYPES = ["student", "full-time tutor", "part-time tutor"] as const;
export const STATUSES = ["pending", "approved", "closed"] as const;
export const GENDERS = ["男", "女"] as const;
export const MODES = ["線上 1對1", "線上小組", "1對1 不上門", "1對1 上門", "小組補習", "補習社小班"] as const;

export const MODE_GROUPS: ReadonlyArray<{ label: string; values: readonly (typeof MODES)[number][] }> = [
  { label: "上課方式", values: MODES },
];

export const DISTRICT_BULK = {
  hongKongIsland: "全港島",
  kowloon: "全九龍",
  newTerritories: "全新界",
} as const;

export const DISTRICT_BULK_TYPES = [
  DISTRICT_BULK.hongKongIsland,
  DISTRICT_BULK.kowloon,
  DISTRICT_BULK.newTerritories,
] as const;

export const DISTRICTS = [
  "中西區", "東區", "南區", "灣仔", "油尖旺", "深水埗", "九龍城", "黃大仙", "觀塘",
  "葵青", "荃灣", "屯門", "元朗", "北區", "大埔", "沙田", "西貢", "離島",
  ...DISTRICT_BULK_TYPES,
] as const;
export const CONTACT_INFO_TYPES = ["WhatsApp", "Instagram", "Threads", "WeChat"] as const;
export const DATE_AVAILABLE_TYPES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export const TIME_SLOTS = ["全日", "00:00", "01:00", "02:00", "03:00", "04:00", "05:00", "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"] as const;
export const SUBJECT_TYPES = ["高中DSE英文", "高中DSE中文", "高中DSE數學", "高中DSE物理", "高中DSE化學", "高中DSE M1", "高中DSE M2", "高中DSE生物", "高中DSE中史", "高中DSE世界歷史", "高中DSE地理", "高中DSE經濟", "高中DSE英國文學", "高中DSE其他科目", "初中DSE英文", "初中DSE中文", "初中DSE數學", "初中DSE通識", "初中DSE其他科目", "小學全科", "小學英文", "小學中文", "小學數學", "小學其他科目", "IELTS", "SAT", "其他科目"] as const;
export const PRIMARY_LEVELS = ["小一", "小二", "小三", "小四", "小五", "小六"] as const;
export const JUNIOR_LEVELS = ["中一", "中二", "中三"] as const;
export const SENIOR_LEVELS = ["中四", "中五", "中六"] as const;

export const LEVEL_BULK = {
  primary: "小學所有年級",
  junior: "初中所有年級",
  senior: "高中所有年級",
} as const;

export const LEVEL_BULK_TYPES = [LEVEL_BULK.primary, LEVEL_BULK.junior, LEVEL_BULK.senior] as const;

export const LEVEL_TYPES = [
  ...PRIMARY_LEVELS,
  ...JUNIOR_LEVELS,
  ...SENIOR_LEVELS,
  ...LEVEL_BULK_TYPES,
  "大專",
  "其他",
] as const;

export const DISTRICT_GROUPS: ReadonlyArray<{ label: string; values: readonly (typeof DISTRICTS)[number][] }> = [
  { label: "香港島", values: ["中西區", "東區", "南區", "灣仔"] },
  { label: "九龍", values: ["油尖旺", "深水埗", "九龍城", "黃大仙", "觀塘"] },
  { label: "新界", values: ["葵青", "荃灣", "屯門", "元朗", "北區", "大埔", "沙田", "西貢", "離島"] },
];

export const LEVEL_GROUPS: ReadonlyArray<{ label: string; values: readonly (typeof LEVEL_TYPES)[number][] }> = [
  { label: "小學", values: PRIMARY_LEVELS },
  { label: "初中", values: JUNIOR_LEVELS },
  { label: "高中", values: SENIOR_LEVELS },
  { label: "其他", values: ["大專", "其他"] },
];

export const WEEKDAY_GROUPS: ReadonlyArray<{ label: string; values: readonly (typeof DATE_AVAILABLE_TYPES)[number][] }> = [
  { label: "星期", values: DATE_AVAILABLE_TYPES },
];

export const TIME_SLOT_GROUPS: ReadonlyArray<{ label: string; values: readonly (typeof TIME_SLOTS)[number][] }> = [
  { label: "時段", values: TIME_SLOTS },
];

/** Shown in the weekly schedule picker (daytime tutoring hours). */
export const SCHEDULE_HOURS = TIME_SLOTS.filter(
  (slot) => slot === "全日" || (slot >= "08:00" && slot <= "22:00"),
) as readonly (typeof TIME_SLOTS)[number][];

const SCHEDULE_HOUR_SLOTS = SCHEDULE_HOURS.filter((slot) => slot !== "全日");

/** Hour chips grouped 早上 / 下午 / 晚上 in the day-first picker. */
export const SCHEDULE_BANDS: ReadonlyArray<{
  id: "morning" | "afternoon" | "evening";
  hours: readonly (typeof TIME_SLOTS)[number][];
}> = [
  { id: "morning", hours: SCHEDULE_HOUR_SLOTS.filter((h) => h >= "08:00" && h <= "12:00") },
  { id: "afternoon", hours: SCHEDULE_HOUR_SLOTS.filter((h) => h >= "13:00" && h <= "17:00") },
  { id: "evening", hours: SCHEDULE_HOUR_SLOTS.filter((h) => h >= "18:00" && h <= "22:00") },
];

export type AvailabilitySlot = {
  day: (typeof DATE_AVAILABLE_TYPES)[number];
  time: (typeof TIME_SLOTS)[number];
};

export const AVAILABILITY_DAY_TIME_SEP = "@";

export const SUBJECT_GROUPS: ReadonlyArray<{ label: string; values: readonly (typeof SUBJECT_TYPES)[number][] }> = [
  {
    label: "高中",
    values: [
      "高中DSE英文", "高中DSE中文", "高中DSE數學", "高中DSE物理", "高中DSE化學",
      "高中DSE M1", "高中DSE M2", "高中DSE生物", "高中DSE中史", "高中DSE世界歷史",
      "高中DSE地理", "高中DSE經濟", "高中DSE英國文學", "高中DSE其他科目",
    ],
  },
  {
    label: "初中",
    values: ["初中DSE英文", "初中DSE中文", "初中DSE數學", "初中DSE通識", "初中DSE其他科目"],
  },
  {
    label: "小學",
    values: ["小學全科", "小學英文", "小學中文", "小學數學", "小學其他科目"],
  },
  { label: "其他", values: ["IELTS", "SAT", "其他科目"] },
];

export type ContactReveal = { type: (typeof CONTACT_INFO_TYPES)[number]; info: string };

// Order matches spreadsheet column order (keep in sync with ListingSchema)
export const COLUMNS = [
  "id", "slug", "type", "status", "gender", "title", "subject", "other_subjects", "level", "other_levels",
  "mode", "budget", "district", "location", "rate", "description", "contact_info", "contact_info_type", "date_available", "time_slot", "duration", "consented", "last_active", "created_at",
] as const;

const text = z.string().trim();
const keyword = text.toLowerCase();

export function splitMulti(value: string): string[] {
  if (!value.trim()) return [];
  return value.split(/[,，]/).map((part) => part.trim()).filter(Boolean);
}

export function joinMulti(values: readonly string[]): string {
  return values.filter(Boolean).join(", ");
}

export function subjectsNeedOther(subjects: readonly string[]): boolean {
  return subjects.some((s) => s.includes("其他"));
}

export function levelsNeedOther(levels: readonly string[]): boolean {
  return levels.includes("其他");
}

function levelInList(level: string, list: readonly string[]): boolean {
  return list.includes(level);
}

/** Map stored level tokens (including bulk) for subject filtering. */
export function expandLevelsForSubjects(levels: readonly string[]): string[] {
  const out: string[] = [];
  for (const level of levels) {
    if (level === LEVEL_BULK.primary) out.push(...PRIMARY_LEVELS);
    else if (level === LEVEL_BULK.junior) out.push(...JUNIOR_LEVELS);
    else if (level === LEVEL_BULK.senior) out.push(...SENIOR_LEVELS);
    else out.push(level);
  }
  return out;
}

export function subjectGroupsForLevels(levels: readonly string[]) {
  const expanded = expandLevelsForSubjects(levels);
  if (expanded.length === 0) return [];
  if (expanded.includes("其他")) return [...SUBJECT_GROUPS];

  const labels = new Set<string>();
  for (const level of expanded) {
    if (levelInList(level, PRIMARY_LEVELS)) {
      labels.add("小學");
    } else if (levelInList(level, JUNIOR_LEVELS)) {
      labels.add("初中");
    } else if (levelInList(level, SENIOR_LEVELS)) {
      labels.add("高中");
      labels.add("其他");
    } else if (level === "大專") {
      labels.add("高中");
      labels.add("其他");
    }
  }

  return SUBJECT_GROUPS.filter((group) => labels.has(group.label));
}

export function allowedSubjectValues(levels: readonly string[]): Set<(typeof SUBJECT_TYPES)[number]> {
  const values = new Set<(typeof SUBJECT_TYPES)[number]>();
  for (const group of subjectGroupsForLevels(levels)) {
    for (const value of group.values) values.add(value);
  }
  return values;
}

export function availabilitySlotKey(slot: AvailabilitySlot): string {
  return `${slot.day}${AVAILABILITY_DAY_TIME_SEP}${slot.time}`;
}

export function encodeAvailability(slots: readonly AvailabilitySlot[]): {
  date_available: string;
  time_slot: string;
} {
  const order = [...DATE_AVAILABLE_TYPES];
  const sorted = [...slots].sort((a, b) => {
    const dayDelta = order.indexOf(a.day) - order.indexOf(b.day);
    if (dayDelta !== 0) return dayDelta;
    return TIME_SLOTS.indexOf(a.time) - TIME_SLOTS.indexOf(b.time);
  });
  const time_slot = sorted.map((slot) => availabilitySlotKey(slot)).join(",");
  const days = order.filter((day) => sorted.some((slot) => slot.day === day));
  return { date_available: joinMulti(days), time_slot };
}

export function decodeAvailability(date_available: string, time_slot: string): AvailabilitySlot[] {
  if (time_slot.includes(AVAILABILITY_DAY_TIME_SEP)) {
    const slots: AvailabilitySlot[] = [];
    for (const part of splitMulti(time_slot)) {
      const at = part.indexOf(AVAILABILITY_DAY_TIME_SEP);
      if (at < 0) continue;
      const day = part.slice(0, at);
      const time = part.slice(at + 1);
      if (!(DATE_AVAILABLE_TYPES as readonly string[]).includes(day)) continue;
      if (!(TIME_SLOTS as readonly string[]).includes(time)) continue;
      slots.push({ day: day as AvailabilitySlot["day"], time: time as AvailabilitySlot["time"] });
    }
    return slots;
  }

  const days = splitMulti(date_available);
  const times = splitMulti(time_slot);
  if (!days.length || !times.length) return [];
  return days.flatMap((day) => times.map((time) => ({
    day: day as AvailabilitySlot["day"],
    time: time as AvailabilitySlot["time"],
  })));
}

export function availabilityByDay(
  slots: readonly AvailabilitySlot[],
): Map<AvailabilitySlot["day"], (typeof TIME_SLOTS)[number][]> {
  const map = new Map<AvailabilitySlot["day"], (typeof TIME_SLOTS)[number][]>();
  for (const slot of slots) {
    const list = map.get(slot.day) ?? [];
    list.push(slot.time);
    map.set(slot.day, list);
  }
  for (const [day, times] of map) {
    map.set(day, [...new Set(times)].sort(
      (a, b) => TIME_SLOTS.indexOf(a) - TIME_SLOTS.indexOf(b),
    ));
  }
  return map;
}

/** `09:00` → `0900`; `全日` unchanged. */
export function formatCompactHour(time: (typeof TIME_SLOTS)[number]): string {
  if (time === "全日") return "全日";
  return time.replace(":", "");
}

function formatHourRangeSegment(
  start: (typeof TIME_SLOTS)[number],
  end: (typeof TIME_SLOTS)[number],
): string {
  const from = formatCompactHour(start);
  const to = formatCompactHour(end);
  return from === to ? from : `${from}-${to}`;
}

/** Collapse consecutive hourly slots into ranges, e.g. `1200-1300 | 1600-1800 | 2100`. */
export function formatDayAvailabilityTimes(
  times: readonly (typeof TIME_SLOTS)[number][],
): string {
  if (times.length === 0) return "";
  if (times.includes("全日")) return "全日";

  const sorted = [...new Set(times.filter((t) => t !== "全日"))].sort(
    (a, b) => TIME_SLOTS.indexOf(a) - TIME_SLOTS.indexOf(b),
  );
  if (sorted.length === 0) return "";

  const segments: string[] = [];
  let runStart = sorted[0];
  let runEnd = sorted[0];

  for (let i = 1; i < sorted.length; i += 1) {
    const slot = sorted[i];
    const prevIdx = TIME_SLOTS.indexOf(runEnd);
    const slotIdx = TIME_SLOTS.indexOf(slot);
    if (slotIdx === prevIdx + 1) {
      runEnd = slot;
    } else {
      segments.push(formatHourRangeSegment(runStart, runEnd));
      runStart = slot;
      runEnd = slot;
    }
  }
  segments.push(formatHourRangeSegment(runStart, runEnd));
  return segments.join(" | ");
}

export function formatAvailabilitySummary(
  slots: readonly AvailabilitySlot[],
  weekdayLabel: (day: string) => string,
): string {
  const byDay = availabilityByDay(slots);
  const order = [...DATE_AVAILABLE_TYPES];
  return order
    .filter((day) => byDay.has(day))
    .map((day) => {
      const times = formatDayAvailabilityTimes(byDay.get(day)!);
      return `${weekdayLabel(day)}: ${times}`;
    })
    .join("；");
}

/** Sheet import: validate multi-values when present (legacy rows may omit availability). */
function multiEnumColumnOptional<T extends readonly string[]>(allowed: T) {
  return text.superRefine((raw, ctx) => {
    if (!raw.trim()) return;
    for (const part of splitMulti(raw)) {
      if (!(allowed as readonly string[]).includes(part)) {
        ctx.addIssue({ code: "custom", message: `Unknown value: ${part}` });
      }
    }
  });
}

function validateTimeSlotColumn(raw: string, ctx: z.RefinementCtx, optional: boolean) {
  if (!raw.trim()) {
    if (!optional) ctx.addIssue({ code: "custom", message: "Required" });
    return;
  }
  if (raw.includes(AVAILABILITY_DAY_TIME_SEP)) {
    for (const part of splitMulti(raw)) {
      const at = part.indexOf(AVAILABILITY_DAY_TIME_SEP);
      if (at < 0) {
        ctx.addIssue({ code: "custom", message: `Invalid slot: ${part}` });
        continue;
      }
      const day = part.slice(0, at);
      const time = part.slice(at + 1);
      if (!(DATE_AVAILABLE_TYPES as readonly string[]).includes(day)) {
        ctx.addIssue({ code: "custom", message: `Unknown day: ${day}` });
      }
      if (!(TIME_SLOTS as readonly string[]).includes(time)) {
        ctx.addIssue({ code: "custom", message: `Unknown time: ${time}` });
      }
    }
    return;
  }
  for (const part of splitMulti(raw)) {
    if (!(TIME_SLOTS as readonly string[]).includes(part)) {
      ctx.addIssue({ code: "custom", message: `Unknown value: ${part}` });
    }
  }
}

function normalizeConsented(raw: unknown): "TRUE" | "FALSE" {
  const canon = String(raw ?? "").trim().toLowerCase();
  if (canon === "true" || canon === "1" || canon === "yes") return "TRUE";
  return "FALSE";
}

function normalizeContactInfoType(raw: unknown): (typeof CONTACT_INFO_TYPES)[number] {
  const trimmed = String(raw ?? "").trim();
  const canon = trimmed.toLowerCase();
  const aliases: Record<string, (typeof CONTACT_INFO_TYPES)[number]> = {
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    threads: "Threads",
    wechat: "WeChat",
  };
  if (aliases[canon]) return aliases[canon];
  if ((CONTACT_INFO_TYPES as readonly string[]).includes(trimmed)) {
    return trimmed as (typeof CONTACT_INFO_TYPES)[number];
  }
  return "WhatsApp";
}

const genderStorage = z.union([z.literal(""), z.enum(GENDERS)]);

function normalizeGender(raw: unknown): "" | (typeof GENDERS)[number] {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed) return "";
  if ((GENDERS as readonly string[]).includes(trimmed)) {
    return trimmed as (typeof GENDERS)[number];
  }
  const canon = trimmed.toLowerCase();
  if (
    canon === "male"
    || canon === "m"
    || trimmed === "男導師"
    || trimmed === "男學生"
  ) {
    return "男";
  }
  if (
    canon === "female"
    || canon === "f"
    || trimmed === "女導師"
    || trimmed === "女學生"
  ) {
    return "女";
  }
  return trimmed as "" | (typeof GENDERS)[number];
}

export function formatGenderMark(gender: string): string {
  if (gender === "男") return "（男）";
  if (gender === "女") return "（女）";
  return "";
}

export function formatGenderPillLabel(gender: string, type: ListingType | string): string {
  if (gender !== "男" && gender !== "女") return "";
  const isStudent = type === "student";
  if (gender === "男") return isStudent ? "男學生" : "男導師";
  return isStudent ? "女學生" : "女導師";
}

/** Approved-sheet rows: tolerate legacy subject/level wording and blank availability. */
export const ListingSchema = z.object({
  id: text.min(1),
  slug: text.min(1),
  type: keyword.pipe(z.enum(LISTING_TYPES)),
  status: keyword.pipe(z.enum(STATUSES)),
  gender: z.preprocess((raw) => normalizeGender(raw), genderStorage),
  title: text.min(3, "Use at least 3 characters").max(120),
  subject: text,
  other_subjects: text,
  level: text,
  other_levels: text,
  mode: multiEnumColumnOptional(MODES),
  budget: text,
  district: multiEnumColumnOptional(DISTRICTS),
  location: text,
  rate: text,
  description: text,
  contact_info: text,
  contact_info_type: z.preprocess(
    (raw) => normalizeContactInfoType(raw),
    z.enum(CONTACT_INFO_TYPES),
  ),
  date_available: multiEnumColumnOptional(DATE_AVAILABLE_TYPES),
  time_slot: text.superRefine((raw, ctx) => validateTimeSlotColumn(raw, ctx, true)),
  duration: text,
  consented: z.preprocess((raw) => normalizeConsented(raw), z.enum(["TRUE", "FALSE"])),
  last_active: text,
  created_at: text,
});

export type Listing = z.infer<typeof ListingSchema>;
export type ListingType = Listing["type"];
export type PublicListing = Omit<Listing, "contact_info" | "status" | "last_active" | "consented">;

const subjectArray = z.array(z.enum(SUBJECT_TYPES)).min(1, "Pick at least one subject");
const districtArray = z.array(z.enum(DISTRICTS)).min(1, "Pick at least one district");
const levelArray = z.array(z.enum(LEVEL_TYPES)).min(1, "Pick at least one level");
const modeArray = z.array(z.enum(MODES)).min(1, "Pick at least one mode");
const availabilitySlotSchema = z.object({
  day: z.enum(DATE_AVAILABLE_TYPES),
  time: z.enum(TIME_SLOTS),
});
const availabilityArray = z.array(availabilitySlotSchema).min(1, "Pick at least one time slot");

export const SubmissionSchema = z.object({
  type: z.enum(LISTING_TYPES),
  title: text.min(3, "Use at least 3 characters").max(120),
  subject: subjectArray,
  other_subjects: text.max(50),
  level: levelArray,
  other_levels: text.max(50),
  mode: modeArray,
  budget: text.max(50),
  district: districtArray,
  location: text.max(80),
  rate: text.max(50),
  description: text.max(2000),
  contact_info: text.min(5).max(100),
  contact_info_type: z.enum(CONTACT_INFO_TYPES),
  gender: z.enum(GENDERS),
  availability: z.preprocess(
    (val) => {
      if (typeof val === "string") {
        try {
          return JSON.parse(val);
        } catch {
          return val;
        }
      }
      return val;
    },
    availabilityArray,
  ),
  duration_hours: z.preprocess((val) => {
    const n = parseInt(String(val ?? ""), 10);
    return Number.isFinite(n) ? n : 0;
  }, z.number().int().min(0)),
  duration_minutes: z.preprocess((val) => {
    const n = parseInt(String(val ?? ""), 10);
    return Number.isFinite(n) ? n : 0;
  }, z.number().int().min(0).max(59)),
}).superRefine((value, ctx) => {
  if (value.type === "student" && value.budget.length < 1) {
    ctx.addIssue({ code: "custom", path: ["budget"], message: "Enter a budget" });
  }
  if (value.type !== "student" && value.rate.length < 1) {
    ctx.addIssue({ code: "custom", path: ["rate"], message: "Enter an hourly rate" });
  }
  if (value.type === "student" && value.level.length !== 1) {
    ctx.addIssue({ code: "custom", path: ["level"], message: "Pick one level" });
  }
  if (subjectsNeedOther(value.subject) && value.other_subjects.length < 2) {
    ctx.addIssue({ code: "custom", path: ["other_subjects"], message: "Describe other subjects" });
  }
  if (levelsNeedOther(value.level) && value.other_levels.length < 2) {
    ctx.addIssue({ code: "custom", path: ["other_levels"], message: "Describe other levels" });
  }
  const durationTotal = value.duration_hours * 60 + value.duration_minutes;
  if (durationTotal < 1) {
    ctx.addIssue({ code: "custom", path: ["duration_minutes"], message: "Enter lesson duration" });
  }
});
export type Submission = z.infer<typeof SubmissionSchema>;

const GENDER_COLUMN_INDEX = COLUMNS.indexOf("gender");
const CONSENTED_COLUMN_INDEX = COLUMNS.indexOf("consented");

/** Pad legacy sheet rows missing `gender` and/or `consented` columns. */
function normalizeSheetRow(row: string[]): string[] {
  if (row.length === COLUMNS.length) return row;
  if (row.length === COLUMNS.length - 1) {
    return COLUMNS.map((_, i) => {
      if (i === GENDER_COLUMN_INDEX) return "";
      if (i < GENDER_COLUMN_INDEX) return row[i] ?? "";
      return row[i - 1] ?? "";
    });
  }
  if (row.length === COLUMNS.length - 2) {
    return COLUMNS.map((_, i) => {
      if (i === GENDER_COLUMN_INDEX || i === CONSENTED_COLUMN_INDEX) return "";
      if (i < GENDER_COLUMN_INDEX) return row[i] ?? "";
      if (i < CONSENTED_COLUMN_INDEX) return row[i - 1] ?? "";
      return row[i - 2] ?? "";
    });
  }
  return row;
}

export function rowToListing(row: string[]): Listing | null {
  const normalized = normalizeSheetRow(row);
  const record = Object.fromEntries(COLUMNS.map((name, i) => [name, normalized[i] ?? ""]));
  const result = ListingSchema.safeParse(record);
  return result.success ? result.data : null;
}

export function listingToRow(listing: Listing): string[] {
  return COLUMNS.map((name) => listing[name]);
}

export function toPublic(l: Listing): PublicListing {
  return {
    id: l.id, slug: l.slug, type: l.type, gender: l.gender, title: l.title, subject: l.subject, other_subjects: l.other_subjects,
    level: l.level, other_levels: l.other_levels, mode: l.mode, budget: l.budget, district: l.district, location: l.location, rate: l.rate,
    description: l.description, contact_info_type: l.contact_info_type, date_available: l.date_available, time_slot: l.time_slot, duration: l.duration,
    created_at: l.created_at,
  };
}

export function slugify(type: ListingType, id: string): string {
  if (type === "student") {
    return `student-${id}`;
  }
  return `tutor-${id}`;
}

export function listingFromSubmission(submission: Submission, id: string, now: string): Listing {
  const budget = normalizeHourlyFeeForStorage(submission.budget || submission.rate);
  const rate = normalizeHourlyFeeForStorage(submission.rate || submission.budget);
  const durationMinutes = submission.duration_hours * 60 + submission.duration_minutes;
  return {
    id,
    slug: slugify(submission.type, id),
    type: submission.type,
    status: "pending",
    gender: submission.gender,
    title: submission.title,
    subject: joinMulti(submission.subject),
    other_subjects: submission.other_subjects || "",
    level: joinMulti(submission.level),
    other_levels: submission.other_levels || "",
    mode: joinMulti(submission.mode),
    budget,
    district: joinMulti(submission.district),
    location: submission.location,
    rate,
    description: submission.description,
    contact_info: submission.contact_info,
    contact_info_type: submission.contact_info_type,
    ...encodeAvailability(submission.availability),
    duration: String(durationMinutes),
    consented: "TRUE",
    last_active: now,
    created_at: now,
  };
}

export function displayMulti(value: string): string {
  return splitMulti(value).join(" · ");
}

function extractFeeAmounts(raw: string): number[] {
  const matches = raw.replace(/,/g, "").match(/\d+(?:\.\d+)?/g);
  if (!matches) return [];
  return matches.map((part) => Number(part)).filter((n) => Number.isFinite(n));
}

function formatFeeAmount(n: number): string {
  const rounded = Math.round(n);
  return `$${rounded}`;
}

/** Display budget/rate as `$250 每小時` or `$300–$400 每小時`. Legacy junk passes through. */
export function formatHourlyFee(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const amounts = extractFeeAmounts(trimmed);
  if (amounts.length === 0) return trimmed;
  if (amounts.length >= 2) {
    return `${formatFeeAmount(amounts[0])}–${formatFeeAmount(amounts[1])} 每小時`;
  }
  return `${formatFeeAmount(amounts[0])} 每小時`;
}

/** Persist normalised fee when we can parse amounts; otherwise keep original text. */
export function normalizeHourlyFeeForStorage(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const formatted = formatHourlyFee(trimmed);
  return formatted.includes("每小時") ? formatted : trimmed;
}

export function parseDurationStored(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const n = parseInt(trimmed, 10);
  if (!Number.isFinite(n) || n < 1) return null;
  return n;
}

export function formatDurationMinutes(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours > 0 && mins > 0) return `每堂：${hours}小時${mins}分鐘`;
  if (hours > 0) return `每堂：${hours}小時`;
  return `每堂：${mins}分鐘`;
}

export function formatDurationStored(raw: string): string {
  const minutes = parseDurationStored(raw);
  if (minutes === null) return "";
  return formatDurationMinutes(minutes);
}

export function createdAtSortKey(iso: string): number {
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t : 0;
}

const DISTRICT_BULK_FOR_GROUP: ReadonlyArray<{
  bulk: (typeof DISTRICT_BULK_TYPES)[number];
  values: readonly (typeof DISTRICTS)[number][];
}> = [
  { bulk: DISTRICT_BULK.hongKongIsland, values: DISTRICT_GROUPS[0].values },
  { bulk: DISTRICT_BULK.kowloon, values: DISTRICT_GROUPS[1].values },
  { bulk: DISTRICT_BULK.newTerritories, values: DISTRICT_GROUPS[2].values },
];

export function listingIncludesDistrict(listingDistrict: string, filter: string): boolean {
  const parts = splitMulti(listingDistrict);
  if (parts.includes(filter)) return true;
  for (const entry of DISTRICT_BULK_FOR_GROUP) {
    if (parts.includes(entry.bulk) && (entry.values as readonly string[]).includes(filter)) {
      return true;
    }
  }
  return false;
}

export function listingIncludesMode(listingMode: string, filter: string): boolean {
  return splitMulti(listingMode).includes(filter);
}

function normalizeHandle(raw: string): string {
  let s = raw.trim();
  s = s.replace(/^@/, "");
  s = s.replace(/^https?:\/\/(www\.)?instagram\.com\//i, "");
  s = s.replace(/^https?:\/\/(www\.)?threads\.net\/@?/i, "");
  s = s.replace(/\/.*$/, "");
  return s.trim();
}

function whatsAppDigits(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 8) {
    digits = `852${digits}`;
  }
  return digits;
}

/** Business WhatsApp for gating student-case inquiries (matches footer link). */
export const BUSINESS_WHATSAPP_DIGITS = "85263520220";

export function buildStudentInquiryHref(opts: {
  title: string;
  slug: string;
  origin: string;
}): string {
  const base = opts.origin.replace(/\/$/, "");
  const caseUrl = `${base}/cases/${opts.slug}`;
  const message = `你好，我有興趣申請呢個個案 ${opts.title}:\n\n${caseUrl}`;
  return `https://wa.me/${BUSINESS_WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function buildContactHref(
  type: (typeof CONTACT_INFO_TYPES)[number],
  info: string,
  listingTitle: string,
): { href: string; label: string } {
  const trimmed = info.trim();
  switch (type) {
    case "WhatsApp": {
      const digits = whatsAppDigits(trimmed);
      const text = encodeURIComponent(`你好，我喺 Kasefy 見到你嘅個案「${listingTitle}」，想聯絡你。`);
      return {
        href: `https://wa.me/${digits}?text=${text}`,
        label: trimmed,
      };
    }
    case "Instagram": {
      const handle = normalizeHandle(trimmed);
      return { href: `https://instagram.com/${encodeURIComponent(handle)}`, label: `@${handle}` };
    }
    case "Threads": {
      const handle = normalizeHandle(trimmed);
      return { href: `https://www.threads.net/@${encodeURIComponent(handle)}`, label: `@${handle}` };
    }
    case "WeChat": {
      const id = trimmed.replace(/\s+/g, "");
      return { href: `weixin://dl/chat?${encodeURIComponent(id)}`, label: id };
    }
    default:
      return { href: `tel:${trimmed}`, label: trimmed };
  }
}