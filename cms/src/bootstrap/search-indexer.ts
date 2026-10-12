import type { Core } from '@strapi/strapi';
// @ts-ignore plain-JS shared module (no tsconfig for search/)
import { toSearchDoc } from '../lib/search-transform';
// Issue 17: real-time Strapi -> OpenSearch indexing via DB lifecycle
// hooks. Enabled when OPENSEARCH_URL is set; failures are logged but
// never block CMS writes.

const INDEX = () => process.env.OPENSEARCH_INDEX ?? 'accounting_search';
const BASE = () => process.env.OPENSEARCH_URL;
const MODELS: Record<string, string> = {
  'api::insight.insight': 'insight',
  'api::member.member': 'member',
  'api::history.history': 'history',
};

const docId = (docType: string, entry: { documentId?: string }) =>
  `${docType}-${entry.documentId}`;

async function upsert(strapi: Core.Strapi, docType: string, entry: any) {
  // unpublished entries must drop out of the index
  if (!entry?.publishedAt) return remove(strapi, docType, entry);
  const res = await fetch(`${BASE()}/${INDEX()}/_doc/${docId(docType, entry)}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(toSearchDoc(docType, entry)),
  });
  if (!res.ok) strapi.log.warn(`search index upsert failed ${res.status}`);
}

async function remove(strapi: Core.Strapi, docType: string, entry: any) {
  const res = await fetch(`${BASE()}/${INDEX()}/_doc/${docId(docType, entry)}`, {
    method: 'DELETE',
  });
  if (!res.ok && res.status !== 404)
    strapi.log.warn(`search index delete failed ${res.status}`);
}

export default async function searchIndexer(strapi: Core.Strapi): Promise<void> {
  if (!BASE()) return;

  const fire = (fn: () => Promise<void>) =>
    fn().catch((e) => strapi.log.warn(`search indexer error: ${e?.message}`));

  strapi.db.lifecycles.subscribe({
    models: Object.keys(MODELS),
    async afterCreate(event: any) {
      await fire(() => upsert(strapi, MODELS[event.model.uid], event.result));
    },
    async afterUpdate(event: any) {
      await fire(() => upsert(strapi, MODELS[event.model.uid], event.result));
    },
    async afterDelete(event: any) {
      await fire(() => remove(strapi, MODELS[event.model.uid], event.result));
    },
  });
  strapi.log.info(`search indexer active -> ${BASE()}/${INDEX()}`);
}
