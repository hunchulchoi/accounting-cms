#!/usr/bin/env node
// Applies search/index-config.json to the shared OpenSearch instance.
// Idempotent: creates index `accounting_search` only when absent, and
// installs an index template for future rollover. Requires OPENSEARCH_URL.
import { readFileSync } from 'node:fs';

const BASE = process.env.OPENSEARCH_URL;
const INDEX = 'accounting_search';
if (!BASE) {
  console.error('OPENSEARCH_URL not set');
  process.exit(1);
}
const cfg = JSON.parse(
  readFileSync(new URL('../search/index-config.json', import.meta.url))
);

const req = async (method, path, body) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null };
};

// index template so future indices pick up the same analysis config
const tpl = await req('PUT', `/_index_template/${INDEX}`, {
  index_patterns: [`${INDEX}`],
  ...cfg,
});
console.log('template:', tpl.status);

// create the index itself if missing (PUT index fails if exists)
const head = await fetch(`${BASE}/${INDEX}`, { method: 'HEAD' });
if (head.status === 404) {
  const r = await req('PUT', `/${INDEX}`, cfg);
  console.log('index create:', r.status, r.body?.acknowledged);
} else {
  console.log('index exists:', head.status);
}
