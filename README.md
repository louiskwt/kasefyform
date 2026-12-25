# Kaseform

A tutoring listing app for independent tutors to find cases.

## Setup

1. Copy `.dev.vars.example` to `.dev.vars` and fill in the Google service account values.
2. Share the spreadsheet with the service account email as an Editor.
3. Keep a tab named `Listings` with these headers in row 1:

```
id, slug, type, status, title, subject, other_subjects, level, other_levels, mode, budget, district, location, rate, description, contact_info, contact_info_type, date_available, time_slot, duration, consented, last_active, created_at
```

4. Install and run:

```sh
pnpm install
pnpm typegen
pnpm dev
```

This project uses the Cloudflare CLI (`cf`), not Wrangler. Generate Worker types with `pnpm exec cf workers types`.

New submissions are saved as `pending`. Mark a row `approved` in the Sheet to publish it.

## Scripts

- `pnpm dev` — local SSR dev server
- `pnpm test` — listing model tests
- `pnpm typecheck` — generate types and run TypeScript
- `pnpm build` — production build
- `pnpm deploy` — deploy with `cf deploy`
