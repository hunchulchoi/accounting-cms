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

export interface MemberSummary {
  id: number;
  documentId: string;
  name: string;
  nameEn: string | null;
  role: string;
  department: string | null;
  email: string | null;
  bio: string | null;
  sortOrder: number;
  photoUrl: string | null;
  specialties: { domain: string; label: string | null }[];
}

interface StrapiMember {
  id: number;
  documentId: string;
  name: string;
  nameEn: string | null;
  role: string;
  department: string | null;
  email: string | null;
  bio: string | null;
  sortOrder: number;
  photo?: { url: string } | null;
  specialties?: { domain: string; label: string | null }[] | null;
}

export async function fetchMembers(): Promise<MemberSummary[]> {
  const params = new URLSearchParams({
    'populate[0]': 'photo',
    'populate[1]': 'specialties',
    'sort[0]': 'sortOrder:asc',
    'sort[1]': 'name:asc',
  });
  try {
    const res = await fetch(`${strapiUrl('/api/members')}?${params}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const body = (await res.json()) as { data: StrapiMember[] };
    return (body.data ?? []).map((m) => ({
      id: m.id,
      documentId: m.documentId,
      name: m.name,
      nameEn: m.nameEn,
      role: m.role,
      department: m.department,
      email: m.email,
      bio: m.bio,
      sortOrder: m.sortOrder,
      photoUrl: mediaUrl(m.photo?.url),
      specialties: m.specialties ?? [],
    }));
  } catch {
    return [];
  }
}

export interface HistoryEntry {
  id: number;
  documentId: string;
  year: number;
  month: number | null;
  description: string;
  isMajor: boolean;
  sortOrder: number;
}

export async function fetchHistories(): Promise<HistoryEntry[]> {
  const params = new URLSearchParams({
    'sort[0]': 'year:desc',
    'sort[1]': 'month:desc',
    'sort[2]': 'sortOrder:asc',
    'pagination[pageSize]': '100',
  });
  try {
    const res = await fetch(`${strapiUrl('/api/histories')}?${params}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const body = (await res.json()) as { data: HistoryEntry[] };
    return body.data ?? [];
  } catch {
    return [];
  }
}

export interface InsightsPage {
  items: InsightSummary[];
  total: number;
  pageCount: number;
}

export async function fetchInsights(options: {
  category?: string;
  page?: number;
  pageSize?: number;
} = {}): Promise<InsightsPage> {
  const { category, page = 1, pageSize = 12 } = options;
  const params = new URLSearchParams({
    'populate[0]': 'thumbnail',
    'populate[1]': 'author',
    'sort[0]': 'publishedAt:desc',
    'pagination[page]': String(page),
    'pagination[pageSize]': String(pageSize),
    'fields[0]': 'title',
    'fields[1]': 'slug',
    'fields[2]': 'category',
    'fields[3]': 'excerpt',
    'fields[4]': 'publishedAt',
  });
  if (category && category !== 'all') {
    params.set('filters[category][$eq]', category);
  }
  try {
    const res = await fetch(`${strapiUrl('/api/insights')}?${params}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return { items: [], total: 0, pageCount: 0 };
    const body = (await res.json()) as {
      data: StrapiInsight[];
      meta: { pagination: { total: number; pageCount: number } };
    };
    return {
      items: (body.data ?? []).map((item) => ({
        id: item.id,
        documentId: item.documentId,
        title: item.title,
        slug: item.slug,
        category: item.category,
        excerpt: item.excerpt,
        publishedAt: item.publishedAt,
        thumbnailUrl: mediaUrl(item.thumbnail?.url),
        authorName: item.author?.name ?? null,
      })),
      total: body.meta.pagination.total,
      pageCount: body.meta.pagination.pageCount,
    };
  } catch {
    return { items: [], total: 0, pageCount: 0 };
  }
}

export interface InsightDetail extends InsightSummary {
  content: string | null;
}

export async function fetchInsight(slug: string): Promise<InsightDetail | null> {
  const params = new URLSearchParams({
    'populate[0]': 'thumbnail',
    'populate[1]': 'author',
    'filters[slug][$eq]': slug,
  });
  try {
    const res = await fetch(`${strapiUrl('/api/insights')}?${params}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const body = (await res.json()) as {
      data: (StrapiInsight & { content?: string | null })[];
    };
    const item = body.data?.[0];
    if (!item) return null;
    return {
      id: item.id,
      documentId: item.documentId,
      title: item.title,
      slug: item.slug,
      category: item.category,
      excerpt: item.excerpt,
      publishedAt: item.publishedAt,
      thumbnailUrl: mediaUrl(item.thumbnail?.url),
      authorName: item.author?.name ?? null,
      content: item.content ?? null,
    };
  } catch {
    return null;
  }
}

export interface PopupEntry {
  id: number;
  documentId: string;
  title: string;
  imageUrl: string | null;
  linkUrl: string | null;
  startAt: string;
  endAt: string;
  displayType: 'modal' | 'banner';
}

export async function fetchActivePopups(): Promise<PopupEntry[]> {
  const now = new Date().toISOString();
  const params = new URLSearchParams({
    'populate[0]': 'image',
    'filters[isActive][$eq]': 'true',
    'filters[startAt][$lte]': now,
    'filters[endAt][$gte]': now,
  });
  try {
    const res = await fetch(`${strapiUrl('/api/popups')}?${params}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const body = (await res.json()) as {
      data: (Omit<PopupEntry, 'imageUrl'> & { image?: { url: string } | null })[];
    };
    return (body.data ?? []).map((p) => ({
      id: p.id,
      documentId: p.documentId,
      title: p.title,
      imageUrl: mediaUrl(p.image?.url),
      linkUrl: p.linkUrl,
      startAt: p.startAt,
      endAt: p.endAt,
      displayType: p.displayType,
    }));
  } catch {
    return [];
  }
}
