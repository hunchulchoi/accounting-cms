import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const servicesPage = readFileSync(new URL('../src/app/services/page.tsx', import.meta.url), 'utf8');
const serviceDetailPage = readFileSync(
  new URL('../src/app/services/[slug]/page.tsx', import.meta.url),
  'utf8',
);

test('services index uses zigzag rows and PageIntro', () => {
  assert.match(servicesPage, /PageIntro/);
  assert.doesNotMatch(servicesPage, /sm:grid-cols-2/);
  assert.match(servicesPage, /odd:|even:|index % 2|flex-row-reverse/);
  assert.match(servicesPage, /py-16\s+sm:px-8\s+sm:py-20/);
});

test('service detail CTA uses btn-cta', () => {
  assert.match(serviceDetailPage, /btn-cta/);
});
