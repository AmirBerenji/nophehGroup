import type { NextConfig } from "next";

/**
 * Content-Security-Policy is shipped in REPORT-ONLY mode first so nothing breaks.
 *
 * To enforce it:
 *   1. Browse the site (and watch the browser console / your report endpoint) until no violations are logged.
 *   2. Change the header name below from "Content-Security-Policy-Report-Only" to "Content-Security-Policy".
 *   3. Ideally replace 'unsafe-inline' in script-src with a per-request nonce (needs middleware, which makes
 *      pages dynamic) or with hashes of the inline scripts Next emits.
 *
 * Allowed: own origin, Google Tag Manager / Google Analytics, Vercel Analytics / Speed Insights, next/image
 * (same origin + data/blob). 'unsafe-eval' is only added in development (React refresh needs it).
 */
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy-Report-Only", value: csp },
];

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    // Qualities used in the app (required by next/image from Next 16)
    qualities: [60, 75],
    // Long-lived cache for optimized gallery images
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
