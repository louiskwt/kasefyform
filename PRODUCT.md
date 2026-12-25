# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are independent Hong Kong tutors scanning for tutoring cases on a phone, often between lessons. Secondary users are parents and students posting a request or browsing tutor offers.

## Product Purpose

Kasefy (repo: kaseform) is a two-sided Hong Kong tutoring listing board. Tutors browse approved student cases; students and parents browse tutor offers. Anyone can post a listing. New posts stay private until a human approves them in a Google Sheet. Contact details stay hidden until a visitor chooses to reveal them.

Success is a tutor tapping a case that matches them, or a poster submitting a listing that later appears on the public list.

## Positioning

A tutor-first case board for independent HK tutors (“幫補習老師穩定搵 case”), not a school marketplace or a classifieds dump. Listings are moderated; contact is revealed on purpose, not listed in the open.

## Operating Context

- Public directory on `/` with search and filters.
- Case detail on `/cases/:slug` with a reveal-contact action.
- Submit form on `/submit` (Turnstile, honeypot, pending status).
- Data lives in a Google Sheet tab `Listings`; the Worker reads approved rows and appends pending ones.
- Language of the product is Traditional Chinese (Hong Kong). Listing type values in the Sheet stay English (`student`, `full-time tutor`, `part-time tutor`).

## Capabilities and Constraints

- Listing fields: type, title, subject, level, mode, budget, district, location, rate, description, contact_info.
- Modes and districts are fixed enums (Cantonese labels already in the model).
- This UI pass does not add fields, change approval, or change Turnstile.
- `/cases` is not a second directory; it redirects to `/`.

## Brand Commitments

- Name in the UI: **Kasefy**.
- Mark: the attached K-with-arrow (coral / blue / teal / gold spark). Do not use the book-and-K mark from the palette sheet.
- Tagline: 幫補習老師穩定搵 case, with coral on “case”.
- Palette (attached design-system sheet):
  - Primary Blue `#2563EB` — primary actions (立即搵 Case / FAB / Continue / 顯示聯絡)
  - Energy Coral `#FF6B35` — case matching, student-case accent, “case” in the tagline
  - Growth Teal `#10B981` — success, tutor-offer accent
  - Learning Gold `#FBBF24` — spark / excellence, not large fills
  - Deep Navy `#1E293B` — typography
  - Light BG `#F8FAFC` — page ground
- Voice: direct Cantonese Traditional Chinese. No English chrome.

## Evidence on Hand

- Brand rasters: `public/mark.png`, favicon set, apple-touch and Android chrome icons (copied from the attached files).
- Palette and lockup reference images (attached in the design pass; not shipped as UI).
- Live listing content comes from the Sheet. Do not invent testimonials, case counts, or pricing claims.

## Product Principles

- Tutor-first, two-sided: the list must make a case worth tapping.
- Contact is a deliberate reveal, not a public field.
- Posting is the other primary job: one obvious path to the form.
- Copy is editable in one file; the UI does not own the words.
- Pending listings are honest: they do not appear until approved.

## Accessibility & Inclusion

Phone-first. Body text and placeholders must meet contrast on Light BG. Keyboard and focus rings are required on every control. `html lang` is `zh-HK`.
