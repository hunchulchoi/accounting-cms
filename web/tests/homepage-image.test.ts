// Local demo image contract for the homepage hero.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const hero = readFileSync(new URL('../src/components/landing/Hero.tsx', import.meta.url), 'utf8');

test('homepage hero uses a bundled, accessible demo image', () => {
  assert.equal(existsSync(new URL('../public/images/advisory-office-v2.webp', import.meta.url)), true);
  assert.match(hero, /alt="가상의 회계법인 상담실과 도심 풍경"/);
  assert.match(hero, /src="\/images\/advisory-office-v2\.webp"/);
  assert.match(hero, /priority/);
});
