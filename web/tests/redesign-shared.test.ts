import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const globals = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');
const pageIntroPath = new URL('../src/components/ui/PageIntro.tsx', import.meta.url);

test('globals enforce Korean keep-all and CTA spring interactions', () => {
  assert.match(globals, /word-break:\s*keep-all/);
  assert.match(globals, /text-wrap:\s*balance/);
  assert.match(globals, /scroll-behavior:\s*smooth/);
  assert.match(globals, /scroll-behavior:\s*auto/);
  assert.match(globals, /\.btn-cta\b/);
  assert.match(globals, /@layer components\s*\{[\s\S]*\.btn-cta\b/);
  assert.match(globals, /\.btn-cta:disabled\s*\{\s*transform:\s*none/);
  assert.match(globals, /scale\(1\.02\)/);
  assert.match(globals, /scale\(0\.98\)/);
  assert.match(globals, /cubic-bezier\(0\.16,\s*1,\s*0\.3,\s*1\)/);
});

test('PageIntro component exists with title and optional lead', () => {
  assert.equal(existsSync(pageIntroPath), true);
  const src = readFileSync(pageIntroPath, 'utf8');
  assert.match(src, /export function PageIntro/);
  assert.match(src, /title:\s*string/);
  assert.match(src, /lead\?:/);
});
