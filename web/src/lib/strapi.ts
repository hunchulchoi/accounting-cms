const STRAPI_BASE = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337';

export function strapiUrl(path: string): string {
  return `${STRAPI_BASE}${path}`;
}

export interface InsightSummary {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string | null;
  publishedAt: string | null;
  thumbnailUrl: string | null;
  authorName: string | null;
}

interface StrapiInsight {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string | null;
  publishedAt: string | null;
  thumbnail?: { url: string } | null;
  author?: { name: string } | null;
}

const mediaUrl = (url?: string | null): string | null => {
  if (!url) return null;
  return url.startsWith('http') ? url : strapiUrl(url);
};

export async function fetchLatestInsights(limit = 3): Promise<InsightSummary[]> {
  const params = new URLSearchParams({
    'populate[0]': 'thumbnail',
    'populate[1]': 'author',
    'sort[0]': 'publishedAt:desc',
    'pagination[pageSize]': String(limit),
    'fields[0]': 'title',
    'fields[1]': 'slug',
    'fields[2]': 'category',
    'fields[3]': 'excerpt',
    'fields[4]': 'publishedAt',
  });

  try {
    const res = await fetch(`${strapiUrl('/api/insights')}?${params}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const body = (await res.json()) as { data: StrapiInsight[] };
    return (body.data ?? []).map((item) => ({
      id: item.id,
      documentId: item.documentId,
      title: item.title,
      slug: item.slug,
      category: item.category,
      excerpt: item.excerpt,
      publishedAt: item.publishedAt,
      thumbnailUrl: mediaUrl(item.thumbnail?.url),
      authorName: item.author?.name ?? null,
    }));
  } catch {
    return [];
  }
}
