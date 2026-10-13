const { test } = require('node:test');
const assert = require('node:assert/strict');
const { provisionPrivateAdmin } = require('../../scripts/provision-private-admin.cjs');

function fixture(existing) {
  const calls = [];
  return { calls, client: { query: async (sql, params) => {
    calls.push({ sql, params });
    if (sql.includes('FROM admin_roles')) return { rows: [{ id: 1 }] };
    if (sql.includes('FROM admin_users u')) return { rows: existing ? [existing] : [] };
    if (sql.startsWith('INSERT INTO admin_users ')) return { rows: [{ id: 8 }] };
    return { rows: [] };
  } } };
}
test('private admin uses only a password hash and preserves recovery credentials before commit', async () => {
  const { client, calls } = fixture();
  let saved = false;
  const result = await provisionPrivateAdmin(client, 'owner@example.com', 'owner', '$2b$12$hash', async () => {
    assert.equal(calls.some(x => x.sql === 'COMMIT'), false);
    saved = true;
  });
  assert.deepEqual(result, { id: 8, created: true });
  assert.equal(saved, true);
  assert.ok(calls.some(x => x.sql.startsWith('INSERT INTO admin_users ') && x.params.includes('$2b$12$hash')));
  assert.equal(calls.at(-1).sql, 'COMMIT');
});
test('existing active owner is preserved and backup failure rolls provisioning back', async () => {
  const existing = fixture({ id: 8, is_active: true, super_admin: true });
  assert.deepEqual(await provisionPrivateAdmin(existing.client, 'owner@example.com', 'owner', 'hash', async () => { throw new Error('should not save'); }), { id: 8, created: false });
  assert.equal(existing.calls.some(x => x.sql.startsWith('INSERT')), false);
  const fresh = fixture();
  await assert.rejects(provisionPrivateAdmin(fresh.client, 'owner@example.com', 'owner', 'hash', async () => { throw new Error('disk'); }), /disk/);
  assert.equal(fresh.calls.at(-1).sql, 'ROLLBACK');
  await assert.rejects(provisionPrivateAdmin(fresh.client, 'demo@firm.kr', 'demo', 'hash', async () => {}), /private email/);
});
