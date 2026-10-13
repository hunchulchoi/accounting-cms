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

test('about uses PageIntro and asymmetric values emphasis', () => {
  assert.match(aboutPage, /PageIntro/);
  assert.match(aboutPage, /text-xl|text-2xl/);
  assert.match(aboutPage, /col-span|border-l-4|border-gold|sm:col-span-2/);
});

test('services index uses zigzag rows and PageIntro', () => {
  assert.match(servicesPage, /PageIntro/);
  assert.doesNotMatch(servicesPage, /sm:grid-cols-2/);
  assert.match(servicesPage, /odd:|even:|index % 2|flex-row-reverse/);
  assert.match(servicesPage, /py-16\s+sm:px-8\s+sm:py-20/);
});

test('service detail CTA uses btn-cta', () => {
  assert.match(serviceDetailPage, /btn-cta/);
});

test('contact uses split form and info columns', () => {
  assert.match(contactPage, /PageIntro/);
  assert.match(contactPage, /lg:grid-cols-/);
  assert.match(contactPage, /companyInfo\.(tel|email)/);
});
