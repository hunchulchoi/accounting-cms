const { test } = require('node:test');
const assert = require('node:assert/strict');
const { repairInsightExcerpt, BAD_EXCERPT, GOOD_EXCERPT } = require('../../scripts/repair-insight-excerpt.cjs');

test('excerpt repair backs up before scoped update, preserves unrelated content and is idempotent', async () => {
  const calls = [];
  let backedUp = false;
  let repaired = false;
  const client = { query: async (sql, params) => {
    calls.push(sql);
    if (sql.startsWith('SELECT')) return { rows: repaired ? [] : [{ id: 1, excerpt: BAD_EXCERPT }] };
    if (sql.startsWith('UPDATE')) {
      assert.equal(backedUp, true);
      assert.deepEqual(params, [GOOD_EXCERPT, '2026-tax-reform', BAD_EXCERPT]);
      assert.match(sql, /WHERE slug = \$2 AND excerpt = \$3/);
      assert.doesNotMatch(sql, /SET content|DELETE/i);
      repaired = true;
      return { rowCount: 2 };
    }
    return { rows: [] };
  } };
  assert.equal(await repairInsightExcerpt(client, async rows => { assert.equal(rows.length, 1); backedUp = true; }), 2);
  assert.equal(await repairInsightExcerpt(client, async () => {}), 0);
  assert.equal(calls.filter(x => x.startsWith('UPDATE')).length, 1);
});

test('backup failure rolls transaction back without changing rows', async () => {
  const calls = [];
  const client = { query: async sql => { calls.push(sql); return { rows: [{ id: 1 }] }; } };
  await assert.rejects(repairInsightExcerpt(client, async () => { throw new Error('disk'); }), /disk/);
  assert.ok(calls.includes('ROLLBACK'));
  assert.equal(calls.some(x => x.startsWith('UPDATE')), false);
});
