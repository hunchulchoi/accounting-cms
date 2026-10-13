// Visual and padding refinement tests across pages and components
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const hero = readFileSync(new URL('../src/components/landing/Hero.tsx', import.meta.url), 'utf8');
const servicesGrid = readFileSync(new URL('../src/components/landing/ServicesGrid.tsx', import.meta.url), 'utf8');
const statsBand = readFileSync(new URL('../src/components/landing/StatsBand.tsx', import.meta.url), 'utf8');
const latestInsights = readFileSync(new URL('../src/components/landing/LatestInsights.tsx', import.meta.url), 'utf8');
const ctaBanner = readFileSync(new URL('../src/components/landing/CtaBanner.tsx', import.meta.url), 'utf8');
const aboutPage = readFileSync(new URL('../src/app/about/page.tsx', import.meta.url), 'utf8');
const servicesPage = readFileSync(new URL('../src/app/services/page.tsx', import.meta.url), 'utf8');
const peoplePage = readFileSync(new URL('../src/app/people/page.tsx', import.meta.url), 'utf8');
const insightsPage = readFileSync(new URL('../src/app/insights/page.tsx', import.meta.url), 'utf8');
const contactPage = readFileSync(new URL('../src/app/contact/page.tsx', import.meta.url), 'utf8');

test('landing sections have streamlined and balanced vertical padding', () => {
  // Hero: compact padding py-12 sm:py-16 lg:py-20
  assert.match(hero, /py-12\s+sm:px-8\s+sm:py-16\s+lg:grid-cols-\[1\.05fr_0\.95fr\]\s+lg:gap-14\s+lg:px-10\s+lg:py-20/);
  // ServicesGrid: reduced from py-20 to py-12 sm:py-16
  assert.match(servicesGrid, /py-12\s+sm:px-8\s+sm:py-16\s+lg:px-10/);
  // StatsBand: reduced from py-14 to py-10 sm:py-12
  assert.match(statsBand, /py-10\s+sm:gap-8\s+sm:px-8\s+sm:py-12\s+lg:grid-cols-4\s+lg:px-10/);
  // LatestInsights: reduced from py-20 to py-12 sm:py-16
  assert.match(latestInsights, /py-12\s+sm:px-8\s+sm:py-16\s+lg:px-10/);
  // CtaBanner: streamlined padding pb-16 sm:pb-20
  assert.match(ctaBanner, /pb-16\s+sm:px-8\s+sm:pb-20\s+lg:px-10/);
});

test('sub-pages have consistent, refined container padding', () => {
  const paddingRegex = /px-5\s+py-10\s+sm:px-8\s+sm:py-12\s+lg:px-10\s+lg:py-14/;
  assert.match(aboutPage, paddingRegex);
  assert.match(servicesPage, paddingRegex);
  assert.match(peoplePage, paddingRegex);
  assert.match(insightsPage, paddingRegex);
  assert.match(contactPage, paddingRegex);
});
