import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const aboutPage = readFileSync(new URL('../src/app/about/page.tsx', import.meta.url), 'utf8');
const servicesPage = readFileSync(new URL('../src/app/services/page.tsx', import.meta.url), 'utf8');
const serviceDetailPage = readFileSync(
  new URL('../src/app/services/[slug]/page.tsx', import.meta.url),
  'utf8',
);
const contactPage = readFileSync(new URL('../src/app/contact/page.tsx', import.meta.url), 'utf8');
const insightsPage = readFileSync(new URL('../src/app/insights/page.tsx', import.meta.url), 'utf8');
const insightDetail = readFileSync(
  new URL('../src/app/insights/[slug]/page.tsx', import.meta.url),
  'utf8',
);
const peoplePage = readFileSync(new URL('../src/app/people/page.tsx', import.meta.url), 'utf8');
const searchPage = readFileSync(new URL('../src/app/search/page.tsx', import.meta.url), 'utf8');
const siteHeader = readFileSync(
  new URL('../src/components/layout/SiteHeader.tsx', import.meta.url),
  'utf8',
);

test('about uses PageIntro and asymmetric values emphasis', () => {
  assert.match(aboutPage, /PageIntro/);
  assert.match(aboutPage, /text-xl|text-2xl/);
  assert.match(aboutPage, /sm:grid-cols-2/);
  assert.doesNotMatch(aboutPage, /sm:grid-cols-3/);
  assert.match(aboutPage, /border-l-4/);
  assert.match(aboutPage, /sm:col-span-2/);
});

test('services index uses numbered editorial rows, imagery and direct detail links', () => {
  assert.match(servicesPage, /PageIntro/);
  assert.doesNotMatch(servicesPage, /sm:grid-cols-2/);
  assert.match(servicesPage, /next\/image/);
  assert.match(servicesPage, /service.offerings/);
  assert.match(servicesPage, /padStart/);
  assert.match(servicesPage, /py-10\s+sm:px-8\s+sm:py-12/);
});

test('service detail CTA uses btn-cta', () => {
  assert.match(serviceDetailPage, /btn-cta/);
  assert.doesNotMatch(serviceDetailPage, /<header/);
});

test('contact uses split form and info columns', () => {
  assert.match(contactPage, /PageIntro/);
  assert.match(contactPage, /lg:grid-cols-/);
  assert.match(contactPage, /companyInfo\.(tel|email)/);
});

test('insights index features first item then grid', () => {
  assert.match(insightsPage, /PageIntro/);
  assert.match(insightsPage, /slice\(1\)|featured|items\[0\]/);
  assert.match(insightsPage, /page === 1/);
  assert.match(insightsPage, /<InsightCard[^>]*featured/);
  assert.doesNotMatch(insightsPage, /<div className="mt-8">\s*<InsightCard/);
});

test('insight detail keeps compact reading width', () => {
  assert.match(insightDetail, /max-w-\[840px\]/);
});

test('people and search use PageIntro', () => {
  assert.match(peoplePage, /PageIntro/);
  assert.match(searchPage, /PageIntro/);
});

test('header CTA uses shared btn-cta class', () => {
  assert.match(siteHeader, /btn-cta/);
  assert.match(siteHeader, /btn-cta[^"]*\bw-full\b/);
});
