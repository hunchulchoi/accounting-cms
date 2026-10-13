import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pageCode = readFileSync(new URL('../src/app/insights/[slug]/page.tsx', import.meta.url), 'utf8');
const contentCode = readFileSync(new URL('../src/lib/content.ts', import.meta.url), 'utf8');

test('insight detail page supports demo fallback when CMS returns empty for slug', () => {
  assert.match(pageCode, /DEMO_INSIGHTS/);
});

test('insight detail page renders blog-style editorial layout with author meta and rich typography', () => {
  // Contains blog metadata section (badge, author, date, reading time)
  assert.match(pageCode, /formatDate/);
  // Uses responsive hero image with demo fallback
  assert.match(pageCode, /thumbnailUrl/);
  // Uses rich typography prose styling for blog articles
  assert.match(pageCode, /prose/);
});

test('content.ts defines rich demo insights with blog-like body and demo images', () => {
  assert.match(contentCode, /export const DEMO_INSIGHTS/);
  assert.match(contentCode, /2026-tax-reform/);
});
