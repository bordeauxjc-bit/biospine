/**
 * MDX is compiled at build time from `content/blog/*.mdx` using
 * `next-mdx-remote/rsc` inside the blog post server component, there's no
 * need for the `@next/mdx` webpack plugin.
 */
/**
 * Content Security Policy.
 *
 * Every origin below was confirmed by loading the production site and reading
 * the actual resource list, not guessed:
 *
 *   www.googletagmanager.com   GA4 gtag loader
 *   www.google-analytics.com   GA4 /g/collect beacon (regional subdomains vary)
 *   www.google.com             Google Maps embed iframe on /contact
 *   api.web3forms.com          appointment form POST (fetch, see ContactForm)
 *
 * Vercel Web Analytics and Speed Insights are first-party: Vercel proxies them
 * through obfuscated same-origin paths, so 'self' already covers them.
 *
 * On 'unsafe-inline' for scripts: Next injects inline bootstrap scripts on every
 * statically generated page, and the GA4 config snippet in app/layout.tsx is
 * inline too. The stricter alternative is a per-request nonce, which requires
 * middleware and forces every page to render dynamically. That would trade away
 * static generation on all 45 pages for this site's threat model, which is a
 * brochure site with one third-party form. The directives that actually blunt
 * injection here are object-src 'none', base-uri 'self', and form-action 'self'.
 *
 * Rollout: defaults to Report-Only so a missed origin cannot take the site down.
 * Set CSP_MODE=enforce in Vercel once the console shows no violations.
 *
 * CSP_MODE is read at BUILD time, not request time. Next serialises headers()
 * into .next/routes-manifest.json during the build, so changing the variable in
 * Vercel has no effect until the next deployment. Verified locally: a server
 * started without CSP_MODE still served the enforcing header from a build made
 * with it.
 */
const cspEnforced = process.env.CSP_MODE === 'enforce';

const cspDirectives = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com",
  "font-src 'self' data:",
  [
    "connect-src 'self'",
    'https://api.web3forms.com',
    'https://www.googletagmanager.com',
    'https://www.google-analytics.com',
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
  ].join(' '),
  'frame-src https://www.google.com',
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  // Spec says this directive is ignored in a report-only policy, and Chrome
  // logs an error for it on every page load. Only emit it when enforcing.
  ...(cspEnforced ? ['upgrade-insecure-requests'] : []),
].join('; ');

const cspHeaderName = cspEnforced
  ? 'Content-Security-Policy'
  : 'Content-Security-Policy-Report-Only';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allows isolated local QA builds without disturbing another running dev server.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  /**
   * Image optimizer settings, tuned for Vercel's image transformation limit.
   *
   * The Hobby plan includes 5,000 image transformations a month and pauses
   * optimization for 30 days past that. Every (width x format) variant is its
   * own transformation, so the levers are (a) how many variants each image
   * fans out into, and (b) how often each one is re-generated. Every value
   * below exists to shrink one of those two numbers.
   *
   * formats: webp only (Next 16's own default). Serving avif AND webp means the
   *   optimizer produces two separate objects per width, because the format is
   *   picked per request from the Accept header, so both get generated. AVIF
   *   is roughly 25% smaller per file but doubles the transformation count,
   *   and it costs far more optimizer CPU per encode.
   *
   * deviceSizes / imageSizes: Next's defaults produce 8 + 7 = 15 candidate
   *   widths, and the seven photos on this site each landed on ~10 of them.
   *   Every photo is rendered inside a layout container that caps at 1240px
   *   (tailwind.config.ts), so the real boxes are small: the 4-up office
   *   gallery is ~272 CSS px per photo, the /about portrait ~464 CSS px. The
   *   widths below cover every real request (828 is the widest a DPR-3 phone
   *   asks for at 50vw; 1920 stays for the mobile 100vw branch) and cut the
   *   typical srcset from ~10 widths to 5.
   *
   * minimumCacheTTL: this value becomes the max-age on /_next/image responses,
   *   so Next's 14400s (4h) default lets every optimized variant expire and be
   *   re-generated up to six times a day. 30 days cuts that about 180x. Not a
   *   year: these URLs are not content-hashed and photos here have been
   *   replaced in place before (waiting-room.jpg), so a long max-age would keep
   *   a replaced photo stale in returning browsers.
   */
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [64, 128, 256],
    minimumCacheTTL: 2592000,
    remotePatterns: [],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.biospinemovedifferently.com',
          },
        ],
        destination: 'https://biospinemovedifferently.com/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        /**
         * Browser caching for the static photos in public/images.
         *
         * Next serves public/ with `max-age=0, must-revalidate`, so returning
         * visitors re-request every photo. This keeps them fresh for a day,
         * then serves stale for up to a week while revalidating.
         *
         * Deliberately short and NOT `immutable`: these filenames are not
         * content hashed, so a long max-age would pin a replaced photo in
         * browsers that already visited.
         */
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          { key: cspHeaderName, value: cspDirectives },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
        ],
      },
    ];
  },
};

export default nextConfig;
