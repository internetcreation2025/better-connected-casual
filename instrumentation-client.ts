import * as Sentry from "@sentry/nextjs";

import { sentryOptions } from "./sentry.shared";

// Runs in the browser before the page becomes interactive: catches errors
// visitors hit that the server never sees.
//
// NOTE for this app: every page here (the mirror and /login) is a route handler
// that returns its own HTML, so Next's browser bundle — and this file — is not
// loaded on them today. Kept so the setup matches our other apps and starts
// working the day a real React page is added. Server errors are covered by
// instrumentation.ts either way.
Sentry.init(sentryOptions);

// Ties client-side navigations to any errors that follow them.
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
