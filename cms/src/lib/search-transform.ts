// Issue 17: transforms a Strapi entry (or static service) into the
// unified accounting_search doc shape. Shared by the CMS lifecycle
// indexer (cms) and the backfill script (scripts/).

export function stripHtml(html: string | null | undefined): string {
  if (!html || typeof html !== 'string') return '';
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function toSearchDoc(docType: string, entry: Record<string, any>): Record<string, any> {
  const base = {
    doc_type: docType,
    ref_id: entry.documentId ?? entry.slug ?? null,
    published_at: entry.publishedAt ?? null,
    updated_at: entry.updatedAt ?? null,
  };
  switch (docType) {
    case 'insight':
      return {
        ...base,
        title: entry.title ?? '',
        body: stripHtml(entry.content),
        excerpt: entry.excerpt ?? '',
        category: entry.category ?? '',
        url: entry.slug ? `/insights/${entry.slug}` : '/insights',
      };
    case 'member':
      return {
        ...base,
        title: entry.name ?? '',
        body: [entry.department, entry.role, stripHtml(entry.bio), entry.email]
          .filter(Boolean)
          .join(' '),
        specialties: (entry.specialties ?? [])
          .map((s: any) => (s?.label ?? s).toString())
          .join(' '),
        url: '/people',
      };
    case 'service':
      return {
        ...base,
        title: entry.title ?? '',
        body: [entry.summary, entry.description, ...(entry.offerings ?? entry.items ?? [])]
          .filter(Boolean)
          .join(' '),
        category: entry.slug ?? '',
        url: `/services/${entry.slug}`,
      };
    case 'history':
      return {
        ...base,
        title: `${entry.year ?? ''}.${String(entry.month ?? '').padStart(2, '0')} ${entry.description ?? ''}`.trim(),
        body: entry.description ?? '',
        url: '/about',
      };
    default:
      return base;
  }
}
