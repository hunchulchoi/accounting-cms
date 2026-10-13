// Local demo image contract for the homepage hero.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const hero = readFileSync(new URL('../src/components/landing/Hero.tsx', import.meta.url), 'utf8');

test('homepage hero uses a bundled, accessible demo image', () => {
  assert.equal(existsSync(new URL('../public/images/hero-advisory.webp', import.meta.url)), true);
  assert.match(hero, /alt="가상의 회계 자문 미팅 장면"/);
  assert.match(hero, /src="\/images\/hero-advisory\.webp"/);
});
