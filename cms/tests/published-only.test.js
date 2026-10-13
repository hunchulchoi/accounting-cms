const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const publishedOnly = require('../dist/src/middlewares/published-only.js').default;

test('public API rejects draft and malformed status before reading documents', async () => {
  for (const status of ['draft', ['draft', 'published'], { $ne: 'published' }]) {
    let called = false;
    const ctx = { query: { status }, forbidden: message => ({ status: 403, message }) };
    const result = await publishedOnly()(ctx, async () => { called = true; });
    assert.equal(result.status, 403);
    assert.equal(called, false);
  }
});

test('normal reads force published status and preserve pagination/filter/populate', async () => {
  for (const status of [undefined, 'published']) {
    const query = { status, filters: { category: 'tax' }, pagination: { page: 2 }, populate: 'author' };
    const ctx = { query };
    await publishedOnly()(ctx, async () => {
      assert.equal(ctx.query.status, 'published');
      assert.deepEqual(ctx.query.filters, query.filters);
      assert.deepEqual(ctx.query.pagination, query.pagination);
      assert.equal(ctx.query.populate, 'author');
    });
  }
});

test('all four collection list and detail routes apply the guard', () => {
  for (const api of ['insight', 'member', 'history', 'popup']) {
    const source = readFileSync(`${__dirname}/../src/api/${api}/routes/${api}.ts`, 'utf8');
    for (const action of ['find', 'findOne']) {
      assert.match(source, new RegExp(`${action}:\\s*\\{\\s*middlewares:\\s*\\['global::published-only'\\]`));
    }
  }
});
