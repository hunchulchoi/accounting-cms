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
const searchPage = readFileSync(new URL('../src/app/search/page.tsx', import.meta.url), 'utf8');

test('landing sections use compact vertical spacing', () => {
  for (const section of [hero, servicesGrid, latestInsights]) {
    assert.match(section, /py-10/);
    assert.match(section, /sm:py-14/);
    assert.doesNotMatch(section, /(?:sm|lg):py-(?:24|28)/);
  }
  assert.match(statsBand, /py-8/);
  assert.match(ctaBanner, /py-10/);
});

test('sub-pages have consistent, refined container padding', () => {
  const subPagePaddingRegex = /px-5\s+py-16\s+sm:px-8\s+sm:py-20\s+lg:px-10/;
  assert.match(aboutPage, subPagePaddingRegex);
  assert.match(peoplePage, /px-5 py-10 sm:px-8 sm:py-12 lg:px-10/);
  assert.match(contactPage, subPagePaddingRegex);
  assert.match(servicesPage, /px-5 py-10 sm:px-8 sm:py-12 lg:px-10/);
  assert.match(insightsPage, subPagePaddingRegex);
  assert.match(searchPage, subPagePaddingRegex);
});
