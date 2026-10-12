// Issue 18: OpenSearch query builder + response mapping
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSearchQuery,
  buildSuggestQuery,
  expandSynonyms,
  mapHits,
} from '../src/lib/search.ts';

test('expandSynonyms OR-expands multi-token domain terms', () => {
  assert.deepEqual(expandSynonyms('내부통제'), ['내부통제', '내부회계관리제도']);
  assert.deepEqual(expandSynonyms('세법'), ['세법']);
  assert.deepEqual(expandSynonyms(''), []);
});

test('search query targets weighted fields + highlight', () => {
  const q = buildSearchQuery('감사');
  const branch = q.query.bool.must[0].bool.should[0].multi_match;
  assert.equal(branch.query, '감사');
  assert.ok(branch.fields.includes('title^3'));
  assert.ok(q.highlight.fields.title && q.highlight.fields.body);
  assert.ok(q.size <= 20);
});

test('suggest query uses title prefix match, small size', () => {
  const q = buildSuggestQuery('세무');
  assert.ok(q.size <= 6);
  assert.ok(
    JSON.stringify(q.query).includes('match_phrase_prefix') ||
      JSON.stringify(q.query).includes('prefix')
  );
});

test('mapHits normalizes hits with highlight fragments', () => {
  const res = {
    hits: {
      hits: [
        {
          _source: { doc_type: 'insight', title: '세법 개정', url: '/insights/x', excerpt: 'e' },
          highlight: { body: ['개정안 <em>법인세</em> 주요'] },
        },
        { _source: { doc_type: 'member', title: '김세종', url: '/people' } },
      ],
    },
  };
  const items = mapHits(res);
  assert.equal(items.length, 2);
  assert.equal(items[0].docType, 'insight');
  assert.ok(items[0].fragments[0].includes('<em>법인세</em>'));
  assert.equal(items[1].url, '/people');
});
