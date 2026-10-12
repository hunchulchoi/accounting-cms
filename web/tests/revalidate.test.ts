// Issue 11: Strapi model name -> cache tag mapping for on-demand ISR
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tagForModel, MODEL_TAGS } from '../src/lib/revalidate-map.ts';

test('all 4 content types map to their cache tags', () => {
  assert.equal(tagForModel('insight'), 'insights');
  assert.equal(tagForModel('api::member.member'), 'members');
  assert.equal(tagForModel('api::history.history'), 'histories');
  assert.equal(tagForModel('popup'), 'popups');
});

test('unknown/empty models get no tag', () => {
  assert.equal(tagForModel('unknown'), null);
  assert.equal(tagForModel(undefined), null);
  assert.equal(tagForModel(''), null);
});

test('tag map only ever contains read-side tags', () => {
  assert.deepEqual(Object.keys(MODEL_TAGS).sort(), [
    'history',
    'insight',
    'member',
    'popup',
  ]);
});
