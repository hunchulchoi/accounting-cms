// Issue 18: OpenSearch query builder + response mapping for the
// unified site search. Server-side only (route handler calls these).
import synonymFile from './query-synonyms.json' with { type: 'json' };

const INDEX = () => process.env.OPENSEARCH_INDEX ?? 'accounting_search';
const BASE = () => process.env.OPENSEARCH_URL ?? '';

const synonyms: Record<string, string[]> = synonymFile.rules;

export function expandSynonyms(term: string): string[] {
  const t = term.trim();
  if (!t) return [];
  const extra = synonyms[t] ?? [];
  return [t, ...extra];
}

export interface SearchHit {
  docType: string;
  title: string;
  url: string;
  excerpt?: string;
  category?: string;
  fragments: string[];
}

export function buildSearchQuery(query: string) {
  const terms = expandSynonyms(query);
  return {
    size: 20,
    query: {
      bool: {
        must: [
          {
            bool: {
              should: terms.map((t) => ({
                multi_match: {
                  query: t,
                  fields: ['title^3', 'body', 'excerpt^2', 'specialties^2'],
                  type: 'best_fields',
                },
              })),
              minimum_should_match: 1,
            },
          },
        ],
      },
    },
    highlight: {
      pre_tags: ['<em>'],
      post_tags: ['</em>'],
      fields: {
        title: { number_of_fragments: 1 },
        body: { fragment_size: 140, number_of_fragments: 2 },
        excerpt: { number_of_fragments: 1 },
      },
    },
    _source: ['doc_type', 'title', 'url', 'excerpt', 'category'],
  };
}

export function buildSuggestQuery(query: string) {
  return {
    size: 6,
    query: {
      match_phrase_prefix: {
        title: { query },
      },
    },
    _source: ['doc_type', 'title', 'url'],
  };
}

export function mapHits(res: {
  hits?: {
    hits?: {
      _source?: Record<string, string | undefined>;
      highlight?: Record<string, string[]>;
    }[];
  };
}): SearchHit[] {
  return (res.hits?.hits ?? []).map((h) => {
    const s = h._source ?? {};
    return {
      docType: s.doc_type ?? '',
      title: s.title ?? '',
      url: s.url ?? '/',
      excerpt: s.excerpt,
      category: s.category,
      fragments: [
        ...(h.highlight?.title ?? []),
        ...(h.highlight?.excerpt ?? []),
        ...(h.highlight?.body ?? []),
      ],
    };
  });
}

async function osSearch(body: unknown) {
  const res = await fetch(`${BASE()}/${INDEX()}/_search`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`opensearch ${res.status}`);
  return res.json();
}

export async function searchDocs(query: string): Promise<SearchHit[]> {
  if (!query.trim() || !BASE()) return [];
  return mapHits(await osSearch(buildSearchQuery(query)));
}

export async function suggestDocs(query: string): Promise<SearchHit[]> {
  if (!query.trim() || !BASE()) return [];
  return mapHits(await osSearch(buildSuggestQuery(query)));
}
