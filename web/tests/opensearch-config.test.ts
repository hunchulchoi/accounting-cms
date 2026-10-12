// Issue 16: unified search index config — nori analyzer, domain dict, mappings
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cfg = JSON.parse(
  readFileSync(new URL('../../search/index-config.json', import.meta.url))
);

test('nori mixed tokenizer with domain user dictionary', () => {
  const t = cfg.settings.analysis.tokenizer.korean_mixed;
  assert.equal(t.type, 'nori_tokenizer');
  assert.equal(t.decompound_mode, 'mixed');
  assert.ok(
    t.user_dictionary_rules.includes('가업승계'),
    'domain user dictionary present'
  );
  assert.ok(t.user_dictionary_rules.includes('내부회계관리제도'));
});

test('pos filter strips 조사·어미 stop tags', () => {
  const f = cfg.settings.analysis.filter.nori_pos_filter;
  assert.equal(f.type, 'nori_part_of_speech');
  assert.ok(f.stoptags.includes('J'), '조사 stripped');
  assert.ok(f.stoptags.includes('E'), '어미 stripped');
});

test('synonym filter uses only single-token-safe rules', () => {
  const s = cfg.settings.analysis.filter.domain_synonyms;
  assert.equal(s.type, 'synonym_graph');
  assert.ok(s.synonyms.length > 0);
  // multi-token domain pairs live in query-synonyms.json (index build rejects them)
  const qs = JSON.parse(readFileSync(new URL('../../search/query-synonyms.json', import.meta.url)));
  assert.ok(qs.rules['내부통제'].includes('내부회계관리제도'));
  assert.ok(qs.rules['회계사무소'].includes('회계법인'));
});

test('unified mapping covers title/body/specialty/tag', () => {
  const p = cfg.mappings.properties;
  assert.equal(p.title.type, 'text');
  assert.equal(p.body.type, 'text');
  assert.equal(p.doc_type.type, 'keyword');
  assert.equal(p.category.type, 'keyword');
  assert.ok(p.specialties, 'member specialties field');
  assert.equal(p.url.type, 'keyword');
  assert.equal(p.published_at.type, 'date');
});
