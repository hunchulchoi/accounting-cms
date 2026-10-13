import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { getMemberPhoto } from '../src/lib/member-image.ts';

test('CMS portrait remains the preferred image', () => {
  assert.deepEqual(getMemberPhoto({ photoUrl: 'https://cms.test/jane.webp', sortOrder: 2 }), { src: 'https://cms.test/jane.webp', isDemo: false });
});

test('missing portraits have stable demo fallback regardless of filtering', () => {
  const member = { photoUrl: null, sortOrder: 3 };
  assert.deepEqual(getMemberPhoto(member), { src: '/images/member-3-v2.webp', isDemo: true });
  assert.deepEqual(getMemberPhoto(member), getMemberPhoto(member));
  assert.equal(getMemberPhoto({ photoUrl: null, sortOrder: 0 }).src, '/images/member-1-v2.webp');
});

test('explicit demo portraits retain demo disclosure', () => {
  assert.equal(getMemberPhoto({ photoUrl: '/images/member-2-v2.webp', sortOrder: 2 }).isDemo, true);
});

test('all four generated portrait assets are bundled locally', () => {
  for (const index of [1, 2, 3, 4]) {
    assert.ok(existsSync(new URL(`../public/images/member-${index}-v2.webp`, import.meta.url)));
  }
});

test('people cards and accessible detail dialog share the portrait component', async () => {
  const { readFileSync } = await import('node:fs');
  const source = readFileSync(new URL('../src/components/people/PeopleGrid.tsx', import.meta.url), 'utf8');
  assert.match(source, /<MemberPortrait member=\{m\}/);
  assert.match(source, /<MemberPortrait member=\{member\}/);
  assert.match(source, /showModal\(\)/);
  assert.match(source, /aria-pressed/);
  assert.match(source, /데모 인물/);
});
