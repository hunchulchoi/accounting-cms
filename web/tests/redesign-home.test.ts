import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const services = readFileSync(
  new URL('../src/components/landing/ServicesGrid.tsx', import.meta.url),
  'utf8',
);

test('home services use bento layout not equal 4-column grid', () => {
  assert.doesNotMatch(services, /lg:grid-cols-4/);
  assert.match(services, /md:grid-cols-6|lg:grid-cols-6|grid-cols-12/);
  assert.match(services, /md:col-span-3|lg:col-span-3|col-span-3|col-span-6/);
  assert.match(services, /py-16/);
});

const insights = readFileSync(
  new URL('../src/components/landing/LatestInsights.tsx', import.meta.url),
  'utf8',
);

test('home insights use featured plus stack layout', () => {
  assert.doesNotMatch(insights, /lg:grid-cols-3/);
  assert.match(
    insights,
    /lg:grid-cols-\[1\.4fr_1fr\]|lg:grid-cols-2|md:grid-cols-\[/,
  );
  assert.match(insights, /insights\[0\]|featured|slice\(1\)/);
});

const cta = readFileSync(
  new URL('../src/components/landing/CtaBanner.tsx', import.meta.url),
  'utf8',
);

test('home CTA is full-bleed navy band with tactile button', () => {
  assert.match(cta, /bg-primary/);
  assert.match(cta, /btn-cta/);
  assert.doesNotMatch(cta, /rounded-3xl bg-primary/);
  assert.match(cta, /px-8|px-10/);
});
