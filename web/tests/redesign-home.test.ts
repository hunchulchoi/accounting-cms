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
