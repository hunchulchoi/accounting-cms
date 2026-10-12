import type { MetadataRoute } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { canonicalUrl, staticSitemapEntries, type SitemapEntry } from '@/lib/seo';
import { fetchInsights } from '@/lib/strapi';

async function insightEntries() {
  'use cache';
  cacheTag('insights');
  cacheLife('minutes');
  const { items } = await fetchInsights({ pageSize: 100 });
  return items.map((i): SitemapEntry => ({
    url: canonicalUrl(`/insights/${i.slug}`),
    lastModified: i.publishedAt ?? undefined,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [...staticSitemapEntries(), ...(await insightEntries())];
}
