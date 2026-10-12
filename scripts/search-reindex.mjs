#!/usr/bin/env node
// Full backfill: pulls all published Strapi entries + static service
// pages and bulk-indexes into accounting_search. Use after index
// recreate or drift. Needs OPENSEARCH_URL + STRAPI_URL (default :1337).
import { toSearchDoc } from '../cms/src/lib/search-transform.ts';
import { SERVICES } from '../web/src/lib/content.ts';

const BASE = process.env.OPENSEARCH_URL;
const INDEX = process.env.OPENSEARCH_INDEX ?? 'accounting_search';
const STRAPI = process.env.STRAPI_URL ?? 'http://localhost:1337';
if (!BASE) {
  console.error('OPENSEARCH_URL not set');
  process.exit(1);
}

const fetchAll = async (ct) => {
  const res = await fetch(`${STRAPI}/api/${ct}?pagination[pageSize]=200`);
  if (!res.ok) throw new Error(`${ct}: ${res.status}`);
  return (await res.json()).data ?? [];
};

const docs = [];
for (const [ct, dt] of [
  ['insights', 'insight'],
  ['members', 'member'],
  ['histories', 'history'],
]) {
  for (const e of await fetchAll(ct)) docs.push({ dt, id: `${dt}-${e.documentId}`, doc: toSearchDoc(dt, e) });
}
for (const s of SERVICES)
  docs.push({ dt: 'service', id: `service-${s.slug}`, doc: toSearchDoc('service', s) });

const bulk = docs
  .map(({ id, doc }) => `${JSON.stringify({ index: { _index: INDEX, _id: id } })}\n${JSON.stringify(doc)}`)
  .join('\n');

const res = await fetch(`${BASE}/_bulk?refresh=true`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: bulk + '\n',
});
const out = await res.json();
console.log(`indexed ${docs.length} docs, errors: ${out.errors}`);
if (out.errors) {
  const first = out.items.find((i) => i.index?.error);
  console.log('first error:', JSON.stringify(first?.index?.error));
}
