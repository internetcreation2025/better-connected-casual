import * as Sentry from "@sentry/nextjs";

import { onRequestError as reportToIcd } from "./error-reporter.mjs";

/** Loads Sentry for whichever server runtime this instance is. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") await import("./sentry.server.config");
  if (process.env.NEXT_RUNTIME === "edge") await import("./sentry.edge.config");
}

/**
 * Report this app's server crashes to BOTH IC Developer (§51) and Sentry.
 *
 * Next calls `onRequestError` for every error thrown while serving a request —
 * a page render, a route handler, a server action. Uptime monitoring cannot see
 * any of these, because the app stays up the whole time: it answers, it just
 * answers with a 500 to one person, who then goes away and tells nobody.
 *
 * The IC Developer reporter needs two environment variables in Vercel, on
 * Production AND Preview:
 *   ICD_APP_NAME   this app's name exactly as IC Developer lists it
 *   ICD_ERRORS_KEY the shared key
 * Without them it does nothing at all, quietly — a developer running this
 * locally should never see failures from a missing key.
 *
 * Neither destination can stop the other: `reportToIcd` swallows its own
 * failures, and `Promise.allSettled` lets one finish even if the other throws.
 */
export const onRequestError: typeof Sentry.captureRequestError = async (error, request, context) => {
  await Promise.allSettled([
    Sentry.captureRequestError(error, request, context),
    reportToIcd(error, request, context),
  ]);
};
