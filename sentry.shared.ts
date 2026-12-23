/**
 * Settings shared by Sentry in the browser, on the server and at the edge.
 *
 * Sentry is the second place this app's errors go; IC Developer's collector
 * (error-reporter.mjs) is the first, and both stay. Sentry adds browser errors,
 * readable stack traces and email alerts.
 *
 * The DSN is the address errors are sent to. It is not a secret (it ships in
 * every page), so it lives here with an env override. Org data is in Sentry's
 * EU region (ingest.de.sentry.io).
 */
const DSN =
  process.env.NEXT_PUBLIC_SENTRY_DSN ||
  "https://ea9ff1f54c31d74851c28c414b544381@o4511336114290688.ingest.de.sentry.io/4512651013259344";

// Only live and preview deployments report; a local `npm run dev` stays quiet.
// NEXT_PUBLIC_SENTRY_ENV is set from VERCEL_ENV in next.config.mjs at build time.
const environment = process.env.NEXT_PUBLIC_SENTRY_ENV || "development";

export const sentryOptions = {
  dsn: DSN,
  environment,
  enabled: environment === "production" || environment === "preview",
  // UK GDPR: no IP addresses, cookies or request bodies on events.
  sendDefaultPii: false,
  // Errors only for now: no performance tracing, which keeps us well inside the
  // free plan's allowance. Raise this to e.g. 0.05 to start sampling.
  tracesSampleRate: 0,
};
