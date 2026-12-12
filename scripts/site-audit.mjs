const baseUrl = (process.argv[2] ?? 'http://127.0.0.1:3100').replace(/\/$/, '');
const canonicalOrigin = (
  process.env.CANONICAL_ORIGIN ?? 'https://biospinemovedifferently.com'
).replace(/\/$/, '');

const decodeText = (value = '') =>
  value
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const matches = (html, pattern) => [...html.matchAll(pattern)];

async function get(pathname) {
  const response = await fetch(`${baseUrl}${pathname}`, { redirect: 'manual' });
  return { response, html: await response.text() };
}

const sitemapResponse = await get('/sitemap.xml');
const sitemapUrls = matches(sitemapResponse.html, /<loc>(.*?)<\/loc>/g).map(
  (match) => match[1],
);
const sitemapPaths = sitemapUrls.map((url) => new URL(url).pathname);
const uniquePaths = [...new Set(sitemapPaths)];

const pages = [];
const htmlByPath = new Map();
const linksByPath = new Map();
const issues = [];
const descriptions = new Map();

if (sitemapResponse.response.status !== 200) {
  issues.push(`Sitemap returned ${sitemapResponse.response.status}`);
}
if (!uniquePaths.includes('/')) issues.push('Sitemap is missing the home page');
for (const url of sitemapUrls) {
  const target = new URL(url);
  if (target.origin !== canonicalOrigin || target.search || target.hash) {
    issues.push(`Sitemap contains a noncanonical URL: ${url}`);
  }
}
if (sitemapPaths.length !== uniquePaths.length) {
  issues.push('Sitemap contains duplicate URLs');
}

for (const pathname of uniquePaths) {
  const { response, html } = await get(pathname);
  htmlByPath.set(pathname, html);

  const title = decodeText(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]);
  const description = html.match(
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i,
  )?.[1];
  const canonical = html.match(
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i,
  )?.[1];
  const visibleText = decodeText(html);
  const suspiciousJoinedWords = [
    ...new Set(visibleText.match(/\b\d{3,}[A-Za-z]{2,}\b/g) ?? []),
  ];
  const h1Count = matches(html, /<h1\b[^>]*>/gi).length;
  const images = matches(html, /<img\b[^>]*>/gi).map((match) => match[0]);
  const imagesMissingAlt = images.filter((image) => !/\balt=["']/i.test(image));
  const jsonLd = matches(
    html,
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  );
  const schemas = [];
  for (const [, value] of jsonLd) {
    try {
      schemas.push(...[JSON.parse(value)].flat());
    } catch {
      issues.push(`${pathname} contains invalid JSON-LD`);
    }
  }

  const clinic = schemas.find((node) => node?.['@type'] === 'MedicalClinic');
  if (clinic?.['@id'] !== `${canonicalOrigin}/#business` ||
      !clinic.address?.streetAddress || !clinic.telephone || !clinic.hasMap) {
    issues.push(`${pathname} is missing clinic information`);
  }
  if (pathname.startsWith('/services/')) {
    const serviceId = `${canonicalOrigin}${pathname}#service`;
    const offered = clinic?.hasOfferCatalog?.itemListElement?.some(
      (offer) => offer.itemOffered?.['@id'] === serviceId,
    );
    if (!offered || !schemas.some((node) => node?.['@id'] === serviceId &&
        node.provider?.['@id'] === clinic?.['@id'])) {
      issues.push(`${pathname} does not match the clinic's service catalog`);
    }
  }

  const hrefs = matches(html, /<a\b[^>]+href=["']([^"']+)["']/gi).map(
    (match) => match[1].replaceAll('&amp;', '&'),
  );
  if (!hrefs.includes(`tel:${clinic?.telephone}`) ||
      !hrefs.includes(clinic?.potentialAction?.target)) {
    issues.push(`${pathname} has inconsistent phone or booking links`);
  }
  const internalLinks = hrefs
    .filter((href) => !/^(mailto:|tel:|javascript:)/i.test(href))
    .map((href) => new URL(href, canonicalOrigin + pathname))
    .filter((url) => url.origin === canonicalOrigin)
    .map((url) => `${url.pathname}${url.hash}`);
  linksByPath.set(pathname, internalLinks);

  if (response.status !== 200) issues.push(`${pathname} returned ${response.status}`);
  if (!title) issues.push(`${pathname} has no title`);
  if (!description) issues.push(`${pathname} has no meta description`);
  if (canonical !== `${canonicalOrigin}${pathname === '/' ? '' : pathname}`) {
    issues.push(`${pathname} has unexpected canonical ${canonical ?? '(missing)'}`);
  }
  if (h1Count !== 1) issues.push(`${pathname} has ${h1Count} H1 elements`);
  if (suspiciousJoinedWords.length) {
    issues.push(
      `${pathname} contains joined number/word text: ${suspiciousJoinedWords.join(', ')}`,
    );
  }
  if (imagesMissingAlt.length) {
    issues.push(`${pathname} has ${imagesMissingAlt.length} image(s) without alt`);
  }
  if (description && descriptions.has(description)) {
    issues.push(pathname + ' shares a description with ' + descriptions.get(description));
  }
  descriptions.set(description, pathname);
  const robotsTags = matches(html, /<meta[^>]+name=["'](?:robots|googlebot)["'][^>]*>/gi);
  if (/\b(noindex|none)\b/i.test([response.headers.get('x-robots-tag'), ...robotsTags].join(' '))) {
    issues.push(pathname + ' is blocked from indexing');
  }

  pages.push({
    pathname,
    status: response.status,
    title,
    titleLength: title.length,
    descriptionLength: description?.length ?? 0,
    h1Count,
    images: images.length,
    imagesMissingAlt: imagesMissingAlt.length,
    suspiciousJoinedWords,
    jsonLdBlocks: jsonLd.length,
    internalLinks: internalLinks.length,
  });
}

const titleGroups = Map.groupBy(pages, (page) => page.title);
for (const [title, group] of titleGroups) {
  if (title && group.length > 1) issues.push(`Duplicate title: ${title}`);
}

const checkedTargets = new Map();
const statuses = new Map(pages.map((page) => [page.pathname, page.status]));
for (const [source, links] of linksByPath) {
  for (const link of links) {
    const targetUrl = new URL(link, canonicalOrigin);
    const targetPath = targetUrl.pathname;
    if (!checkedTargets.has(targetPath)) {
      checkedTargets.set(targetPath, statuses.get(targetPath) ?? (await get(targetPath)).response.status);
    }
    const status = checkedTargets.get(targetPath);
    if (status !== 200) issues.push(`${source} links to ${targetPath} (${status})`);

    if (targetUrl.hash && htmlByPath.has(targetPath)) {
      const id = decodeURIComponent(targetUrl.hash.slice(1));
      const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (!new RegExp(`\\bid=["']${escapedId}["']`).test(htmlByPath.get(targetPath))) {
        issues.push(`${source} links to missing fragment ${targetPath}${targetUrl.hash}`);
      }
    }
  }
}

const depths = new Map([['/', 0]]);
const queue = ['/'];
while (queue.length) {
  const current = queue.shift();
  const nextDepth = depths.get(current) + 1;
  for (const link of linksByPath.get(current) ?? []) {
    const target = new URL(link, canonicalOrigin).pathname;
    if (uniquePaths.includes(target) && !depths.has(target)) {
      depths.set(target, nextDepth);
      queue.push(target);
    }
  }
}
const orphans = uniquePaths.filter((pathname) => !depths.has(pathname));
if (orphans.length) issues.push(`Orphan sitemap pages: ${orphans.join(', ')}`);

const robots = await get('/robots.txt');
if (robots.response.status !== 200) issues.push(`robots.txt returned ${robots.response.status}`);
if (/Disallow:\s*\/_next\//i.test(robots.html)) {
  issues.push('robots.txt blocks /_next/ assets');
}

if (!robots.html.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`)) {
  issues.push('robots.txt is missing the canonical sitemap');
}

const missingPage = await get('/quality-gate-not-a-real-page');
if (missingPage.response.status !== 404) {
  issues.push(`Unknown route returned ${missingPage.response.status}, expected 404`);
}

const result = {
  baseUrl,
  canonicalOrigin,
  auditedAt: new Date().toISOString(),
  summary: {
    sitemapUrls: uniquePaths.length,
    pagesReturning200: pages.filter((page) => page.status === 200).length,
    uniqueInternalTargets: checkedTargets.size,
    maxDepth: Math.max(...depths.values()),
    orphans: orphans.length,
    issues: issues.length,
  },
  issues,
  pages,
};

console.log(JSON.stringify(result, null, 2));
if (issues.length) process.exitCode = 1;
