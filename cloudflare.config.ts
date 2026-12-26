import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "kaseform",
    domains: ["kasefy.app", "www.kasefy.app"],
    workersDev: true,
    compatibilityDate: "2026-12-08",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    entrypoint: "./workers/app.ts",
    env: {
      GOOGLE_SERVICE_ACCOUNT_EMAIL: bindings.secret(),
      GOOGLE_PRIVATE_KEY: bindings.secret(),
      GOOGLE_SHEET_ID: bindings.secret(),
      TURNSTILE_SECRET_KEY: bindings.secret(),
      SITE_URL: bindings.text("https://kasefy.app"),
      TURNSTILE_SITE_KEY: bindings.text("1x00000000000000000000AA"),
    },
  },
});
