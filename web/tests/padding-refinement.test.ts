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
  // Hero: section padding py-16 sm:py-24 lg:py-28
  assert.match(hero, /py-16\s+sm:px-8\s+sm:py-24\s+lg:grid-cols-\[1\.05fr_0\.95fr\]\s+lg:gap-14\s+lg:px-10\s+lg:py-28/);
  // ServicesGrid: bento section rhythm py-16 sm:py-24
  assert.match(servicesGrid, /py-16\s+sm:px-8\s+sm:py-24\s+lg:px-10/);
  // StatsBand: proof band rhythm py-12 sm:py-16
  assert.match(statsBand, /py-12\s+sm:gap-8\s+sm:px-8\s+sm:py-16\s+lg:grid-cols-4\s+lg:px-10/);
  // LatestInsights: section rhythm py-16 sm:py-24
  assert.match(latestInsights, /py-16\s+sm:px-8\s+sm:py-24\s+lg:px-10/);
  // CtaBanner: full-bleed band rhythm py-16 sm:py-20
  assert.match(ctaBanner, /px-5\s+py-16\s+sm:px-8\s+sm:py-20\s+lg:.*lg:px-10/);
});

test('sub-pages have consistent, refined container padding', () => {
  const paddingRegex = /px-5\s+py-10\s+sm:px-8\s+sm:py-12\s+lg:px-10\s+lg:py-14/;
  const aboutPaddingRegex = /px-5\s+py-16\s+sm:px-8\s+sm:py-20\s+lg:px-10/;
  assert.match(aboutPage, aboutPaddingRegex);
  assert.match(peoplePage, paddingRegex);
  assert.match(contactPage, aboutPaddingRegex);

  const servicesPaddingRegex = /px-5\s+py-16\s+sm:px-8\s+sm:py-20\s+lg:px-10/;
  assert.match(servicesPage, servicesPaddingRegex);
});

test('insights index uses about or services vertical padding rhythm', () => {
  const insightsPaddingRegex = /px-5\s+py-16\s+sm:px-8\s+sm:py-20\s+lg:px-10/;
  assert.match(insightsPage, insightsPaddingRegex);
});
