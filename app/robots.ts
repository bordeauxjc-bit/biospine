import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

/**
 * Crawl policy, written with Vercel Fast Origin Transfer in mind.
 *
 * Every crawler fetch is a candidate cache fill, and crawlers hit from many
 * PoPs, so each one pays the origin-transfer cost again. With 45 prerendered
 * routes plus the optimized image variants, a single aggressive scraper can
 * move a meaningful share of a month's allowance on its own.
 *
 * Kept fully allowed on purpose:
 *   - Googlebot, Bingbot, DuckDuckBot: the search traffic this site exists for.
 *   - AhrefsBot: the owner runs Ahrefs analytics on this domain. Blocking it
 *     would blind that reporting.
 *   - GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot: AI answer engines. These
 *     do cost crawl budget, but for a local marketing site they are an
 *     increasingly real referral source ("chiropractor in Lake City"), so the
 *     tradeoff is deliberately in favour of discoverability. Flip them into the
 *     blocked list below if origin transfer is still the binding constraint.
 *
 * Blocked: high-volume scrapers and SEO-index crawlers that send no visitors.
 */
const BLOCKED_CRAWLERS = [
  'Bytespider',
  'PetalBot',
  'MJ12bot',
  'DotBot',
  'SemrushBot',
  'DataForSeoBot',
  'ImagesiftBot',
  'Scrapy',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: '/api/',
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: '/api/',
      },
      {
        userAgent: BLOCKED_CRAWLERS,
        disallow: '/',
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
