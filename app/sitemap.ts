import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';
import { getAllPosts } from '@/lib/blog';
import { conditionGuides } from '@/lib/conditions';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/', '/about', '/services', '/conditions', '/new-patients', '/contact',
    '/locations/lake-city', '/areas-we-serve', '/insurance-and-costs', '/reviews',
    '/blog', '/privacy',
    ...siteConfig.services.map((service) => service.href),
    ...conditionGuides.map((condition) => `/conditions/${condition.slug}`),
  ];

  return [
    ...pages.map((path) => ({ url: `${siteConfig.url}${path}` })),
    ...getAllPosts().map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
    })),
  ];
}
