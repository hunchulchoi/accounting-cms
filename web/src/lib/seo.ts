import type { Metadata } from 'next';

// SEO helpers (issue 12): canonical URL building + static sitemap entries.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export function pageMetadata(title: string, description: string, path: string, image = '/opengraph-image'): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: '회계법인', locale: 'ko_KR', type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export function canonicalUrl(path: string): string {
  if (path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export interface SitemapEntry {
  url: string;
  lastModified?: string;
  changeFrequency?:
    | 'always'
    | 'hourly'
    | 'daily'
    | 'weekly'
    | 'monthly'
    | 'yearly'
    | 'never';
  priority?: number;
}

const STATIC_PATHS: { path: string; priority: number; changeFrequency: NonNullable<SitemapEntry['changeFrequency']> }[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/services/audit', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/tax', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/venture', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/succession', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/people', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/insights', priority: 0.9, changeFrequency: 'daily' },
  { path: '/contact', priority: 0.7, changeFrequency: 'yearly' },
];

export function staticSitemapEntries(): SitemapEntry[] {
  return STATIC_PATHS.map(({ path, ...rest }) => ({
    url: canonicalUrl(path),
    ...rest,
  }));
}
