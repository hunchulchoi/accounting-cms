// Issue 17: Strapi entry -> OpenSearch doc transform
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toSearchDoc, stripHtml } from '../../cms/src/lib/search-transform.ts';

test('insight entry maps to unified doc', () => {
  const d = toSearchDoc('insight', {
    documentId: 'abc', title: '세법 개정', slug: 'tax',
    category: 'tax', excerpt: '요약', content: '<p>본문</p>',
  });
  assert.equal(d.doc_type, 'insight');
  assert.equal(d.ref_id, 'abc');
  assert.equal(d.url, '/insights/tax');
  assert.equal(d.body, '본문');
  assert.equal(d.excerpt, '요약');
  assert.equal(d.category, 'tax');
});

test('member entry maps with specialties joined', () => {
  const d = toSearchDoc('member', {
    documentId: 'm1', name: '김세종', department: '경영총괄',
    bio: '<p>Big4</p>',
    specialties: [{ label: '회계감사' }, { label: '내부회계관리제도' }],
  });
  assert.equal(d.doc_type, 'member');
  assert.equal(d.title, '김세종');
  assert.ok(d.specialties.includes('내부회계관리제도'));
  assert.equal(d.url, '/people');
  assert.ok(d.body.includes('Big4'));
});

test('static service maps to service doc', () => {
  const d = toSearchDoc('service', {
    slug: 'audit', title: '회계감사',
    summary: '법정감사', offerings: ['감사', '검토'],
  });
  assert.equal(d.doc_type, 'service');
  assert.equal(d.url, '/services/audit');
  assert.ok(d.body.includes('검토'));
});

test('stripHtml removes tags and collapses whitespace', () => {
  assert.equal(stripHtml('<h2>A</h2><p>B <b>C</b></p>'), 'A B C');
  assert.equal(stripHtml(''), '');
  assert.equal(stripHtml(null), '');
});
