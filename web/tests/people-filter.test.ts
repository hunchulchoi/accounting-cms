import { test } from 'node:test';
import assert from 'node:assert/strict';
import { peopleField, peopleFilterQuery } from '../src/lib/people-filter.ts';

test('direct entry restores a supported people field, invalid fields select all', () => {
  assert.equal(peopleField(new URLSearchParams('field=tax')), 'tax');
  assert.equal(peopleField(new URLSearchParams('field=audit')), 'audit');
  assert.equal(peopleField(new URLSearchParams('field=invalid')), 'all');
  assert.equal(peopleField(new URLSearchParams()), 'all');
});

test('tab navigation updates only field and all removes it, preserving other query values', () => {
  assert.equal(peopleFilterQuery('source=services&field=tax', 'audit'), 'source=services&field=audit');
  assert.equal(peopleFilterQuery('source=services&field=tax', 'all'), 'source=services');
});
