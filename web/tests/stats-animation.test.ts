// Scroll reveal contract for the homepage proof points.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const statsBand = readFileSync(new URL('../src/components/landing/StatsBand.tsx', import.meta.url), 'utf8');
const globalStyles = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');

test('homepage proof points reveal on scroll and respect reduced motion', () => {
  assert.match(statsBand, /IntersectionObserver/);
  assert.match(statsBand, /prefers-reduced-motion:\s*reduce/);
  assert.match(globalStyles, /translateY\(1rem\)/);
  assert.match(globalStyles, /prefers-reduced-motion:\s*reduce/);
  assert.match(statsBand, /value:\s*'18'/);
  assert.match(statsBand, /1,147\+/);
  assert.match(statsBand, /4\.87\/5\.0/);
  assert.match(statsBand, /Big4/);
  assert.doesNotMatch(statsBand, /20\+/);
  assert.doesNotMatch(statsBand, /98%/);
  assert.match(statsBand, /text-left|items-start/);
  assert.match(statsBand, /tabular-nums|tnum/);
});
