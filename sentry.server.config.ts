import * as Sentry from "@sentry/nextjs";

import { sentryOptions } from "./sentry.shared";

// Node.js server runtime. Loaded once at start-up from instrumentation.ts.
Sentry.init(sentryOptions);
