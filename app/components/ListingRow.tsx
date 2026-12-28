import { Link } from "react-router";
import { copy } from "../copy/zh-HK";
import {
  displayMulti,
  formatDurationMinutes,
  formatDurationStored,
  formatGenderPillLabel,
  formatHourlyFee,
  type ListingType,
} from "../models/listing";
import { IconChevron } from "./icons";

export type ListingRowData = {
  type: ListingType | string;
  gender?: string;
  title: string;
  subject?: string;
  level?: string;
  district?: string;
  rate?: string;
  budget?: string;
  duration?: string;
  /** Preview form state: total minutes before sheet storage */
  durationMinutes?: number;
};

export function ListingRow({
  listing,
  to,
}: {
  listing: ListingRowData;
  to?: string;
}) {
  const isStudent = listing.type === "student";
  const payRaw = listing.rate || listing.budget;
  const pay = payRaw ? formatHourlyFee(payRaw) : "";
  const durationLabel = listing.durationMinutes != null && listing.durationMinutes > 0
    ? formatDurationMinutes(listing.durationMinutes)
    : listing.duration
      ? formatDurationStored(listing.duration)
      : "";
  const typeLabel = copy.listingType[listing.type] ?? listing.type;
  const genderPill = listing.gender ? formatGenderPillLabel(listing.gender, listing.type) : "";
  const subject = listing.subject ? displayMulti(listing.subject) : "";
  const level = listing.level ? displayMulti(listing.level) : "";
  const district = listing.district ? displayMulti(listing.district) : "";
  const subjectLevel = [subject, level].filter(Boolean).join(" · ");

  const inner = (
  <>
    <span className="row-header">
      <span className="row-title">{listing.title || "—"}</span>
      {to ? <IconChevron className="row-chevron" /> : null}
    </span>
    <span className="row-sub">
      <span className={`type-pill ${isStudent ? "type-student" : "type-tutor"}`}>{typeLabel}</span>
      {genderPill ? (
        <span
          className={`gender-pill ${listing.gender === "女" ? "gender-pill-female" : "gender-pill-male"}`}
        >
          {genderPill}
        </span>
      ) : null}
      {subjectLevel ? <span className="row-meta">{subjectLevel}</span> : null}
    </span>
    {district ? <span className="row-district">{district}</span> : null}
    {pay || durationLabel ? (
      <span className="row-footer">
        {pay ? <span className="row-pay">{pay}</span> : <span />}
        {durationLabel ? <span className="row-duration">{durationLabel}</span> : null}
      </span>
    ) : null}
  </>
  );

  if (to) {
    return (
      <Link className="listing-row" to={to}>
        {inner}
      </Link>
    );
  }

  return <div className="listing-row listing-row-static">{inner}</div>;
}