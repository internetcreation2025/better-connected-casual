import * as Sentry from "@sentry/nextjs";

import { sentryOptions } from "./sentry.shared";

// Edge runtime (proxy.ts runs here). Loaded from instrumentation.ts.
Sentry.init(sentryOptions);
