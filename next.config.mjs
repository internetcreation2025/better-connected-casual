// Shared across our apps — see security-headers.mjs.
import { securityHeaders } from "./security-headers.mjs";
import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // WordPress permalinks use trailing slashes; match them to avoid redirect hops.
  trailingSlash: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'betterconnected.me' },
    ],
  },

  poweredByHeader: false,
  // Which Vercel environment this build is for (production / preview), baked in
  // at build time so the browser side of Sentry knows it too. sentry.shared.ts.
  env: { NEXT_PUBLIC_SENTRY_ENV: process.env.VERCEL_ENV || "development" },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders({
          // The login page pulls Poppins from Google Fonts with an @import, so
          // the stylesheet and the font files come from two different hosts.
          // Miss either and the page renders in a fallback face.
          style: ['https://fonts.googleapis.com'],
          font: ['https://fonts.gstatic.com'],
          // Images still served from the old WordPress domain (see remotePatterns).
          img: ['https://betterconnected.me'],
          // Sentry error reports (EU region).
          connect: ['https://o4511336114290688.ingest.de.sentry.io'],
        }),
      },
    ];
  },
};

// Sentry. Readable stack traces need the source maps uploaded at build time,
// which needs SENTRY_AUTH_TOKEN (set in Vercel by Sentry's Vercel integration).
// Without it the upload is skipped and the build still succeeds; error
// reporting itself works either way.
export default withSentryConfig(nextConfig, {
  org: "internet-creation-ltd",
  project: "better-connected-casual",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
  widenClientFileUpload: true,
  silent: !process.env.CI,
});
