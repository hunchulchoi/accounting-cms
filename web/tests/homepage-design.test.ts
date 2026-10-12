// Homepage hero presentation contract for the Horizon Trust design system.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const hero = readFileSync(new URL('../src/components/landing/Hero.tsx', import.meta.url), 'utf8');

test('homepage hero pairs its message with a responsive expertise panel', () => {
  assert.match(hero, /lg:grid-cols-\[1\.05fr_0\.95fr\]/);
  assert.match(hero, /감사\s*·\s*세무\s*·\s*재무자문/);
  assert.match(hero, /업무 영역 보기/);
});
