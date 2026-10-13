// Demo images contract for CEO greeting and member profiles
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const aboutPage = readFileSync(new URL('../src/app/about/page.tsx', import.meta.url), 'utf8');
const peoplePage = readFileSync(new URL('../src/app/people/page.tsx', import.meta.url), 'utf8');

test('about page greeting section renders CEO portrait image', () => {
  assert.equal(existsSync(new URL('../public/images/ceo-greeting.webp', import.meta.url)), true);
  assert.match(aboutPage, /src="\/images\/ceo-greeting\.webp"/);
  assert.match(aboutPage, /alt="대표이사 인사말 프로필"/);
});

test('people page provides fallback demo member profiles when CMS has no data', () => {
  assert.equal(existsSync(new URL('../public/images/member-1.webp', import.meta.url)), true);
  assert.equal(existsSync(new URL('../public/images/member-2.webp', import.meta.url)), true);
  assert.equal(existsSync(new URL('../public/images/member-3.webp', import.meta.url)), true);
  assert.equal(existsSync(new URL('../public/images/member-4.webp', import.meta.url)), true);
  assert.match(peoplePage, /DEMO_MEMBERS/);
});
