import { describe, expect, it } from "vitest";
import {
  buildContactHref,
  buildStudentInquiryHref,
  BUSINESS_WHATSAPP_DIGITS,
  COLUMNS,
  createdAtSortKey,
  decodeAvailability,
  encodeAvailability,
  formatDayAvailabilityTimes,
  formatDurationMinutes,
  formatDurationStored,
  formatGenderMark,
  formatGenderPillLabel,
  formatHourlyFee,
  joinMulti,
  listingFromSubmission,
  listingIncludesDistrict,
  listingIncludesMode,
  listingToRow,
  rowToListing,
  slugify,
  splitMulti,
  subjectGroupsForLevels,
  SubmissionSchema,
  toPublic,
} from "./listing";

const row = [
  "a1", "tutor-a1", "full-time tutor", "Approved ", "男",
  "Math tutor",
  "高中DSE數學, 高中DSE物理", "額外科目", "中五, 大專", "",
  "線上 1對1", "$300", "中西區, 灣仔", "Online", "$300",
  "Details for this listing", "91234567", "WhatsApp", "Monday, Friday", "Monday@09:00,Friday@18:00", "90",
  "FALSE", "2026-12-25T00:00:00.000Z", "2026-12-25T00:00:00.000Z",
];

const submissionBase = {
  type: "student" as const,
  title: "Need IB Higher Level Math Tutor",
  subject: ["高中DSE數學"],
  level: ["中五"],
  other_levels: "",
  other_subjects: "",
  mode: ["線上 1對1"] as const,
  budget: "$300 - $400 / hr",
  district: ["中西區"] as const,
  location: "",
  rate: "",
  description: "",
  contact_info: "91234567",
  contact_info_type: "WhatsApp" as const,
  gender: "女" as const,
  availability: [{ day: "Monday" as const, time: "09:00" as const }],
  duration_hours: 1,
  duration_minutes: 30,
};

describe("listing model", () => {
  it("parses a hand-edited row with comma-separated fields", () => {
    const listing = rowToListing(row);
    expect(listing?.status).toBe("approved");
    expect(listing?.gender).toBe("男");
    expect(splitMulti(listing!.subject)).toEqual(["高中DSE數學", "高中DSE物理"]);
    expect(listing?.duration).toBe("90");
    expect(listing?.consented).toBe("FALSE");
  });
  it("parses blank gender on full-width rows", () => {
    const blankGender = [...row];
    blankGender[4] = "";
    const listing = rowToListing(blankGender);
    expect(listing?.gender).toBe("");
    expect(listing?.title).toBe("Math tutor");
  });
  it("normalizes gender aliases from the sheet", () => {
    const alias = [...row];
    alias[4] = "男導師";
    expect(rowToListing(alias)?.gender).toBe("男");
  });
  it("parses legacy rows without gender column", () => {
    const withoutGender = row.filter((_, i) => i !== 4);
    const listing = rowToListing(withoutGender);
    expect(listing?.gender).toBe("");
    expect(listing?.title).toBe("Math tutor");
  });
  it("parses legacy rows without gender or consented column", () => {
    const legacy = row.filter((_, i) => i !== 4 && i !== 21);
    expect(legacy).toHaveLength(22);
    const listing = rowToListing(legacy);
    expect(listing?.consented).toBe("FALSE");
    expect(listing?.gender).toBe("");
    expect(listing?.last_active).toBe("2026-12-25T00:00:00.000Z");
  });
  it("rejects an unknown type", () => {
    expect(rowToListing(["a1", "s", "oops"])).toBeNull();
  });
  it("maps listing to sheet row order with gender at index 4", () => {
    const listing = rowToListing(row)!;
    const out = listingToRow(listing);
    expect(out).toHaveLength(COLUMNS.length);
    expect(out[4]).toBe("男");
    expect(COLUMNS[4]).toBe("gender");
  });
  it("never exposes contact details", () => {
    expect(JSON.stringify(toPublic(rowToListing(row)!))).not.toContain("91234567");
  });
  it("includes gender on public listings", () => {
    expect(toPublic(rowToListing(row)!).gender).toBe("男");
  });
  it("handles slug generation", () => {
    expect(slugify("student", "x1")).toBe("student-x1");
    expect(slugify("full-time tutor", "x1")).toBe("tutor-x1");
    expect(slugify("part-time tutor", "x1")).toBe("tutor-x1");
  });
  it("creates a pending listing from a submission", () => {
    const listing = listingFromSubmission(
      SubmissionSchema.parse(submissionBase),
      "x8k29a",
      "2026-12-25T00:00:00.000Z",
    );
    expect(listing.status).toBe("pending");
    expect(listing.gender).toBe("女");
    expect(listing.slug).toBe("student-x8k29a");
    expect(listing.rate).toBe("$300–$400 每小時");
    expect(listing.duration).toBe("90");
    expect(listing.consented).toBe("TRUE");
    expect(listing.subject).toBe(joinMulti(["高中DSE數學"]));
    expect(listing.mode).toBe("線上 1對1");
  });
  it("requires gender on submissions", () => {
    const { gender: _gender, ...withoutGender } = submissionBase;
    expect(SubmissionSchema.safeParse(withoutGender).success).toBe(false);
    expect(SubmissionSchema.safeParse({ ...submissionBase, gender: "男" }).success).toBe(true);
  });
  it("formats gender marks for display", () => {
    expect(formatGenderMark("男")).toBe("（男）");
    expect(formatGenderMark("女")).toBe("（女）");
    expect(formatGenderMark("")).toBe("");
  });
  it("formats gender pill labels by role", () => {
    expect(formatGenderPillLabel("女", "student")).toBe("女學生");
    expect(formatGenderPillLabel("男", "student")).toBe("男學生");
    expect(formatGenderPillLabel("女", "part-time tutor")).toBe("女導師");
    expect(formatGenderPillLabel("男", "full-time tutor")).toBe("男導師");
    expect(formatGenderPillLabel("", "student")).toBe("");
  });
  it("requires at least 3 characters in title", () => {
    const base = {
      type: "student" as const,
      subject: ["高中DSE數學"],
      other_subjects: "",
      level: ["中五"],
      other_levels: "",
      mode: ["線上 1對1"] as const,
      budget: "$300",
      district: ["中西區"] as const,
      location: "",
      rate: "",
      description: "",
      contact_info: "91234567",
      contact_info_type: "WhatsApp" as const,
      gender: "男" as const,
      availability: [{ day: "Monday" as const, time: "09:00" as const }],
      duration_hours: 1,
      duration_minutes: 0,
    };
    expect(SubmissionSchema.safeParse({ ...base, title: "ab" }).success).toBe(false);
    expect(SubmissionSchema.safeParse({ ...base, title: "尋導師" }).success).toBe(true);
  });
  it("requires other_subjects when 其他 is selected", () => {
    const result = SubmissionSchema.safeParse({
      type: "student",
      title: "Need IB Higher Level Math Tutor",
      subject: ["高中DSE其他科目"],
      other_subjects: "",
      level: ["中五"],
      other_levels: "",
      mode: ["線上 1對1"],
      budget: "$300",
      district: ["中西區"],
      location: "",
      rate: "",
      description: "",
      contact_info: "91234567",
      contact_info_type: "WhatsApp",
      gender: "女",
      availability: [{ day: "Monday", time: "09:00" }],
      duration_hours: 1,
      duration_minutes: 0,
    });
    expect(result.success).toBe(false);
  });
  it("formats consecutive hours as compact ranges", () => {
    expect(formatDayAvailabilityTimes(["12:00", "13:00"])).toBe("1200-1300");
    expect(formatDayAvailabilityTimes(["12:00", "13:00", "16:00", "17:00", "18:00", "21:00"])).toBe(
      "1200-1300 | 1600-1800 | 2100",
    );
    expect(formatDayAvailabilityTimes(["09:00"])).toBe("0900");
    expect(formatDayAvailabilityTimes(["全日"])).toBe("全日");
  });
  it("round-trips per-day availability", () => {
    const encoded = encodeAvailability([
      { day: "Monday", time: "09:00" },
      { day: "Friday", time: "18:00" },
    ]);
    expect(encoded.time_slot).toBe("Monday@09:00,Friday@18:00");
    expect(decodeAvailability(encoded.date_available, encoded.time_slot)).toEqual([
      { day: "Monday", time: "09:00" },
      { day: "Friday", time: "18:00" },
    ]);
  });
  it("matches mode filters against multi modes", () => {
    expect(listingIncludesMode("線上 1對1, 1對1 上門", "1對1 上門")).toBe(true);
    expect(listingIncludesMode("線上 1對1", "1對1 上門")).toBe(false);
  });
  it("matches district filters against multi districts", () => {
    expect(listingIncludesDistrict("中西區, 灣仔", "灣仔")).toBe(true);
    expect(listingIncludesDistrict("中西區, 灣仔", "觀塘")).toBe(false);
  });
  it("builds WhatsApp link with HK prefix", () => {
    const { href } = buildContactHref("WhatsApp", "91234567", "Test case");
    expect(href).toMatch(/^https:\/\/wa\.me\/85291234567\?text=/);
  });
  it("builds student inquiry link to business WhatsApp with title and slug URL", () => {
    const href = buildStudentInquiryHref({
      title: "尋 DSE 數學導師",
      slug: "student-3x4b3p",
      origin: "https://kasefy.app",
    });
    expect(href).toMatch(new RegExp(`^https://wa\\.me/${BUSINESS_WHATSAPP_DIGITS}\\?text=`));
    const text = decodeURIComponent(href.split("?text=")[1]!);
    expect(text).toBe(
      "你好，我有興趣申請呢個個案 尋 DSE 數學導師:\n\nhttps://kasefy.app/cases/student-3x4b3p",
    );
  });
  it("builds Threads profile link", () => {
    const { href, label } = buildContactHref("Threads", "@karl_kasefy_hk", "Test case");
    expect(href).toBe("https://www.threads.net/@karl_kasefy_hk");
    expect(label).toBe("@karl_kasefy_hk");
  });
  it("filters subject groups by student level", () => {
    expect(subjectGroupsForLevels(["小四"]).map((g) => g.label)).toEqual(["小學"]);
    expect(subjectGroupsForLevels(["中二"]).map((g) => g.label)).toEqual(["初中"]);
    expect(subjectGroupsForLevels(["中五"]).map((g) => g.label)).toEqual(["高中", "其他"]);
    expect(subjectGroupsForLevels(["小學所有年級"]).map((g) => g.label)).toEqual(["小學"]);
  });
  it("matches district bulk tokens in filters", () => {
    expect(listingIncludesDistrict("全港島", "灣仔")).toBe(true);
    expect(listingIncludesDistrict("全九龍", "觀塘")).toBe(true);
    expect(listingIncludesDistrict("全港島", "沙田")).toBe(false);
  });
  it("normalises hourly fees for display", () => {
    expect(formatHourlyFee("250")).toBe("$250 每小時");
    expect(formatHourlyFee("$350 / 小時")).toBe("$350 每小時");
    expect(formatHourlyFee("$300 – $400 / 小時")).toBe("$300–$400 每小時");
    expect(formatHourlyFee("not a price")).toBe("not a price");
  });
  it("formats stored duration minutes", () => {
    expect(formatDurationMinutes(90)).toBe("每堂：1小時30分鐘");
    expect(formatDurationMinutes(45)).toBe("每堂：45分鐘");
    expect(formatDurationMinutes(120)).toBe("每堂：2小時");
    expect(formatDurationStored("90")).toBe("每堂：1小時30分鐘");
  });
  it("sorts created_at keys for newest-first", () => {
    expect(createdAtSortKey("2026-12-26T00:00:00.000Z")).toBeGreaterThan(
      createdAtSortKey("2026-12-25T00:00:00.000Z"),
    );
    expect(createdAtSortKey("")).toBe(0);
  });
});