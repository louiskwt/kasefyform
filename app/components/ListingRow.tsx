import { Link } from "react-router";
import { copy } from "../copy/zh-HK";
import { displayMulti, type ListingType } from "../models/listing";
import { IconChevron } from "./icons";

export type ListingRowData = {
  type: ListingType | string;
  title: string;
  subject?: string;
  level?: string;
  district?: string;
  rate?: string;
  budget?: string;
};

export function ListingRow({
  listing,
  to,
}: {
  listing: ListingRowData;
  to?: string;
}) {
  const isStudent = listing.type === "student";
  const pay = listing.rate || listing.budget;
  const typeLabel = copy.listingType[listing.type] ?? listing.type;
  const subject = listing.subject ? displayMulti(listing.subject) : "";
  const level = listing.level ? displayMulti(listing.level) : "";
  const district = listing.district ? displayMulti(listing.district) : "";
  const meta = [subject, level, district].filter(Boolean);

  const inner = (
    <>
      <span className="row-main">
        <span className="row-title">{listing.title || "—"}</span>
        <span className="row-sub">
          <span className={`type-pill ${isStudent ? "type-student" : "type-tutor"}`}>{typeLabel}</span>
          {meta.length ? <span className="row-meta">{meta.join(" · ")}</span> : null}
        </span>
      </span>
      {pay ? <span className="row-pay">{pay}</span> : null}
      {to ? <IconChevron className="row-chevron" /> : null}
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