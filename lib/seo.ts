import { socialLinks } from '@/content/site';

// The site's permanent address. Set NEXT_PUBLIC_SITE_URL in Vercel when a
// custom domain is connected (e.g. https://www.example.com) and every
// canonical URL, the sitemap, robots.txt and social previews follow it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lenainthewild.com').replace(/\/$/, '');

export const SITE_NAME = 'Lena in the Wild';

export const SAME_AS = [socialLinks.Instagram, socialLinks.TikTok, socialLinks.YouTube, 'https://substack.com/@lenainthewild'];

// Indexable pages, for the sitemap.
export const PAGES = [
  { path: '/', priority: 1 },
  { path: '/my-story', priority: 0.9 },
  { path: '/life-design', priority: 0.9 },
  { path: '/freedom-frequency', priority: 0.8 },
  { path: '/5-day-reconnect', priority: 0.8 },
  { path: '/photography', priority: 0.8 },
  { path: '/intuition-blueprint', priority: 0.8 },
  { path: '/naluri-socials-ai', priority: 0.8 },
  { path: '/privacy', priority: 0.3 },
];

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;

// Breadcrumb trail for an inner page: Home › page.
export function breadcrumbs(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name, item: absoluteUrl(path) },
    ],
  };
}
