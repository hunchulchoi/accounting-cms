// Public read-permission contract (issue 6): read-only find/findOne for the
// 4 collections, no mutations, applied idempotently at bootstrap.
const { test } = require('node:test');
const assert = require('node:assert/strict');

const {
  PUBLIC_READ_ACTIONS,
  ensurePublicReadPermissions,
} = require('../dist/src/bootstrap/public-permissions.js');

test('public read actions cover exactly the 4 collections', () => {
  const apis = Object.keys(PUBLIC_READ_ACTIONS).sort();
  assert.deepEqual(apis, ['history', 'insight', 'member', 'popup']);
});

test('only read actions are granted (find/findOne), never mutations', () => {
  for (const [api, actions] of Object.entries(PUBLIC_READ_ACTIONS)) {
    assert.deepEqual(actions.sort(), ['find', 'findOne'], `${api} grants mutations`);
  }
});

test('ensurePublicReadPermissions creates missing permissions only', async () => {
  const created = [];
  const existing = new Set(['api::insight.insight.find']);
  const strapi = {
    db: {
      query: (model) => {
        assert.equal(model, 'plugin::users-permissions.permission');
        return {
          findOne: async ({ where }) =>
            existing.has(where.action) ? { id: 1 } : null,
          create: async ({ data }) => created.push(data.action),
        };
      },
    },
  };
  await ensurePublicReadPermissions(strapi, { id: 7 });
  assert.equal(created.length, 7, '8 desired - 1 existing');
  assert.ok(!created.includes('api::insight.insight.find'));
  assert.ok(created.every((a) => a.includes('.find')), 'only find actions');
});
