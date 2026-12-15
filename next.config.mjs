/** @type {import('next').NextConfig} */

/**
 * Security headers.
 *
 * Added 2026-09-25 after the site audit: the geo-optimizer Trust Stack scored
 * Technical Trust 3/5, missing Content-Security-Policy and X-Frame-Options.
 * These are cheap Technical-SEO and AI-trust points.
 *
 * The CSP is deliberately permissive about styles and images because Next's
 * font pipeline and next/image both inline styles and emit data: URIs. It
 * still closes off framing, object embedding, and arbitrary form targets.
 *
 * 2026-12-15: https://app.cal.com added to script-src and a frame-src
 * directive introduced, for the Cal.com booking embed
 * (components/booking/CalFloatingButton.tsx). Both are single-host
 * allowances, not wildcards. frame-src is new, so until now Cal's modal
 * iframe fell through to default-src 'self' and would have been blocked —
 * the button would have opened an empty modal. Note that frame-src governs
 * what this site may embed; frame-ancestors 'none' and X-Frame-Options DENY
 * still forbid anyone embedding this site, and are untouched.
 */
const CSP = [
  "default-src 'self'",
  // Next.js injects inline bootstrap scripts; 'unsafe-inline' is required
  // until the app moves to a nonce-based CSP via middleware.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://app.cal.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https:",
  "frame-src 'self' https://app.cal.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: CSP },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
