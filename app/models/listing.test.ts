import { describe, expect, it } from "vitest";
import { listingFromSubmission, rowToListing, slugify, toPublic } from "./listing";

const row = [
  "a1", "tutor-a1", "full-time tutor", "Approved ", "Math tutor",
  "高中DSE數學", "", "高中", "",
  "線上 1對1", "$300", "中西區", "Online", "$300",
  "Details for this listing", "secret@example.com", "WhatsApp", "Monday", "09:00",
  "2026-12-25T00:00:00.000Z", "2026-12-25T00:00:00.000Z",
];

describe("listing model", () => {
  it("parses a hand-edited row", () => {
    expect(rowToListing(row)?.status).toBe("approved");
  });
  it("rejects an unknown type", () => {
    expect(rowToListing(["a1", "s", "oops"])).toBeNull();
  });
  it("never exposes contact details", () => {
    expect(JSON.stringify(toPublic(rowToListing(row)!))).not.toContain("secret@");
  });
  it("handles slug generation", () => {
    expect(slugify("student", "x1")).toBe("student-x1");
    expect(slugify("full-time tutor", "x1")).toBe("tutor-x1");
    expect(slugify("part-time tutor", "x1")).toBe("tutor-x1");
  });
  it("creates a pending listing from a submission", () => {
    const listing = listingFromSubmission({
      type: "student",
      title: "Need IB Higher Level Math Tutor",
      subject: "高中DSE數學",
      level: "高中",
      other_levels: "",
      other_subjects: "",
      mode: "線上 1對1",
      budget: "$300 - $400 / hr",
      district: "中西區",
      location: "Online",
      rate: "",
      description: "Looking for a patient tutor for weekly IB HL math sessions.",
      contact_info: "whatsapp:123",
      contact_info_type: "WhatsApp",
      date_available: "Monday",
      time_slot: "09:00",
    }, "x8k29a", "2026-12-25T00:00:00.000Z");
    expect(listing.status).toBe("pending");
    expect(listing.slug).toBe("student-x8k29a");
    expect(listing.rate).toBe("$300 - $400 / hr");
  });
});
