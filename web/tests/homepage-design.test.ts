import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const hero = readFileSync(new URL('../src/components/landing/Hero.tsx', import.meta.url), 'utf8');

test('homepage hero pairs message with image plane and no overlay card', () => {
  assert.match(hero, /lg:grid-cols-\[1\.05fr_0\.95fr\]/);
  assert.match(hero, /HORIZON TRUST/);
  assert.match(hero, /업무 영역 보기/);
  assert.match(hero, /btn-cta/);
  assert.doesNotMatch(hero, /<figcaption/);
  assert.doesNotMatch(hero, /ADVISORY, WITH CLARITY/);
});
