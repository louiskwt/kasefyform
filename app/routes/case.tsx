import { data, useFetcher } from "react-router";
import { SiteChrome } from "../components/SiteChrome";
import { ContactPlatformIcon, IconBack } from "../components/icons";
import { cloudflareContext } from "../context";
import { copy } from "../copy/zh-HK";
import {
  DATE_AVAILABLE_TYPES,
  availabilityByDay,
  formatDayAvailabilityTimes,
  buildContactHref,
  buildStudentInquiryHref,
  decodeAvailability,
  formatDurationStored,
  formatGenderPillLabel,
  formatHourlyFee,
  splitMulti,
  type ContactReveal,
} from "../models/listing";
import { getApprovedContact, getApprovedListingBySlug } from "../services/cases.server";
import type { Route } from "./+types/case";

const CONTACT_ICON_CLASS: Record<ContactReveal["type"], string> = {
  WhatsApp: "contact-action-icon-whatsapp",
  Instagram: "contact-action-icon-instagram",
  Threads: "contact-action-icon-threads",
  WeChat: "contact-action-icon-wechat",
};

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.listing) {
    return [{ title: copy.meta.caseNotFoundTitle }];
  }
  const title = `${loaderData.listing.title} | ${copy.brand}`;
  const description = loaderData.listing.description.slice(0, 160) || copy.meta.homeDescription;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "article" },
  ];
}

export async function loader({ context, params, request }: Route.LoaderArgs) {
  const env = context.get(cloudflareContext).env;
  const listing = await getApprovedListingBySlug(env, params.slug);
  if (!listing) {
    throw data("Not Found", { status: 404 });
  }
  const origin = env.SITE_URL || new URL(request.url).origin;
  return { listing, origin };
}

export async function action({ context, params, request }: Route.ActionArgs) {
  const form = await request.formData();
  if (form.get("intent") !== "reveal") {
    return data({ error: "Unsupported action" }, { status: 400 });
  }
  const contact = await getApprovedContact(context.get(cloudflareContext).env, params.slug);
  if (!contact) {
    throw data("Not Found", { status: 404 });
  }
  return { contact };
}

function ContactAction({
  href,
  platform,
}: {
  href: string;
  platform: ContactReveal["type"];
}) {
  return (
    <div className="contact-reveal">
      <p className="preview-label">{copy.case.contact}</p>
      <a
        className="contact-action"
        href={href}
        rel="noopener noreferrer"
        target="_blank"
        aria-label={`${platform}，${copy.case.contactTap}`}
      >
        <span
          className={`contact-action-icon ${CONTACT_ICON_CLASS[platform]}`}
          aria-hidden="true"
        >
          <ContactPlatformIcon type={platform} />
        </span>
        <span className="contact-action-text">
          <span className="contact-action-platform">{platform}</span>
          <span className="contact-action-cta">{copy.case.contactTap}</span>
        </span>
      </a>
    </div>
  );
}

export default function CasePage({ loaderData }: Route.ComponentProps) {
  const { listing, origin } = loaderData;
  const fetcher = useFetcher<typeof action>();
  const contact = fetcher.data && "contact" in fetcher.data ? fetcher.data.contact : null;
  const revealing = fetcher.state !== "idle";
  const typeLabel = copy.listingType[listing.type] ?? listing.type;
  const genderPill = formatGenderPillLabel(listing.gender, listing.type);
  const isStudent = listing.type === "student";
  const payRaw = listing.rate || listing.budget;
  const pay = payRaw ? formatHourlyFee(payRaw) : "";
  const durationLabel = formatDurationStored(listing.duration);
  const subjects = splitMulti(listing.subject);
  const levels = splitMulti(listing.level);
  const districts = splitMulti(listing.district);
  const modes = splitMulti(listing.mode);
  const availabilitySlots = decodeAvailability(listing.date_available, listing.time_slot);
  const byDay = availabilityByDay(availabilitySlots);
  const weekdayLabel = (day: string) => copy.form.weekdays[day] ?? day;
  const contactLink = contact
    ? buildContactHref(contact.type, contact.info, listing.title)
    : null;
  const studentInquiryHref = isStudent
    ? buildStudentInquiryHref({ title: listing.title, slug: listing.slug, origin })
    : null;

  return (
    <SiteChrome compactBrand>
      <article className="detail">
        <a className="detail-back" href="/">
          <IconBack />
          {copy.case.back}
        </a>
        <div className="detail-type-row">
          <span className={`type-pill ${isStudent ? "type-student" : "type-tutor"}`}>{typeLabel}</span>
          {genderPill ? (
            <span
              className={`gender-pill ${listing.gender === "女" ? "gender-pill-female" : "gender-pill-male"}`}
            >
              {genderPill}
            </span>
          ) : null}
        </div>
        <h1>{listing.title}</h1>
        <div className="meta">
          {subjects.map((value) => (
            <span key={value} className="pill">{value}</span>
          ))}
          {listing.other_subjects ? <span className="pill">{listing.other_subjects}</span> : null}
          {levels.map((value) => (
            <span key={value} className="pill">{value}</span>
          ))}
          {listing.other_levels ? <span className="pill">{listing.other_levels}</span> : null}
          {modes.map((value) => (
            <span key={value} className="pill">{value}</span>
          ))}
          {districts.map((value) => (
            <span key={value} className="pill">{value}</span>
          ))}
          {listing.location ? <span className="pill">{listing.location}</span> : null}
          {pay ? <span className="pill">{pay}</span> : null}
          {durationLabel ? <span className="pill">{durationLabel}</span> : null}
        </div>
        {byDay.size > 0 ? (
          <section className="availability">
            <p className="preview-label">{copy.case.availability}</p>
            <ul className="schedule-readout">
              {DATE_AVAILABLE_TYPES.filter((day) => byDay.has(day)).map((day) => {
                const times = formatDayAvailabilityTimes(byDay.get(day)!).replace(
                  "全日",
                  copy.form.schedule.allDay,
                );
                return (
                  <li key={day}>
                    <span className="schedule-readout-day">{weekdayLabel(day)}</span>
                    <span className="schedule-readout-times">{times}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
        {listing.description ? <p className="detail-body">{listing.description}</p> : null}
        {isStudent && studentInquiryHref ? (
          <ContactAction href={studentInquiryHref} platform="WhatsApp" />
        ) : contactLink && contact ? (
          <ContactAction href={contactLink.href} platform={contact.type} />
        ) : (
          <fetcher.Form method="post">
            <input type="hidden" name="intent" value="reveal" />
            <button className="btn-primary" type="submit" disabled={revealing}>
              {revealing ? copy.case.revealing : copy.case.reveal}
            </button>
          </fetcher.Form>
        )}
      </article>
    </SiteChrome>
  );
}