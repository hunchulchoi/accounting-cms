import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const hero = readFileSync(new URL('../src/components/landing/Hero.tsx', import.meta.url), 'utf8');

test('homepage hero has editorial hierarchy, clear demo disclosure and working CTAs', () => {
  assert.match(hero, /lg:grid-cols-\[1\.05fr_0\.95fr\]/);
  assert.match(hero, /HORIZON TRUST/);
  assert.match(hero, /업무 영역 보기/);
  assert.match(hero, /btn-cta/);
  assert.match(hero, /데모 사이트/);
  assert.match(hero, /가상 공간/);
  assert.match(hero, /bg-canvas/);
  assert.match(hero, /기업의 다음 결정에/);
  assert.doesNotMatch(hero, /ADVISORY, WITH CLARITY/);
});

test('services include bundled contextual imagery and accessible navigation', () => {
  const services = readFileSync(new URL('../src/components/landing/ServicesGrid.tsx', import.meta.url), 'utf8');
  assert.match(services, /next\/image/);
  assert.match(services, /hero-advisory\.webp/);
  assert.match(services, /advisory-office-v2\.webp/);
  assert.match(services, /service\.href/);
  assert.match(services, /01/);
});

test('insights without a CMS thumbnail retain contextual demo imagery', () => {
  const card = readFileSync(new URL('../src/components/insights/InsightCard.tsx', import.meta.url), 'utf8');
  assert.match(card, /post\.thumbnailUrl\s*\?\?/);
  assert.match(card, /advisory-office-v2\.webp/);
  assert.doesNotMatch(card, /<rect x="3" y="3"/);
});
