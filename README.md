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

## Deploy to Cloudflare Workers

This app is already set up for the [Cloudflare CLI](https://developers.cloudflare.com/cf/) (`cf`): React Router SSR, Workers Static Assets, and typed config in `cloudflare.config.ts`.

1. Sign in (once per machine):

   ```sh
   pnpm exec cf auth login
   ```

2. Keep secrets in `.dev.vars` (see `.dev.vars.example`). For the **first** deploy of a new Worker, pass them on the command line:

   ```sh
   pnpm exec cf deploy --secrets-file .dev.vars --force
   ```

   Later deploys can use `pnpm deploy` if secrets are already on the Worker.

3. Set production values after you know the URL:
   - `SITE_URL` — canonical origin (e.g. `https://kaseform.<subdomain>.workers.dev` or your custom domain). Used for the sitemap and Turnstile hostname checks.
   - `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` — replace Cloudflare’s test keys before accepting real submissions.

   ```sh
   pnpm exec cf workers secrets update SITE_URL --worker kaseform --type secret_text --text "https://kasefy.app"
   ```

4. Custom domains are declared in `cloudflare.config.ts` (`domains`). Use the apex URL (`https://kasefy.app`); `www` is wired on deploy but has no redirect to apex yet.

5. Optional: `pnpm exec cf deploy --dry-run` builds and validates without uploading.

**Live:** https://kasefy.app (also https://kaseform.tabletx-sync.workers.dev)
