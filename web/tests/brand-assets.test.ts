// Horizon Trust brand asset contract.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const header = readFileSync(new URL('../src/components/layout/SiteHeader.tsx', import.meta.url), 'utf8');

test('header uses the branded logo and the app provides an SVG favicon', () => {
  assert.equal(existsSync(new URL('../public/images/horizon-trust-logo.svg', import.meta.url)), true);
  assert.equal(existsSync(new URL('../src/app/icon.svg', import.meta.url)), true);
  assert.match(header, /src="\/images\/horizon-trust-logo\.svg"/);
  assert.match(header, /alt="Horizon Trust 회계법인 로고"/);
});
