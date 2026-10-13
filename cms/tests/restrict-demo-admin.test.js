const { test } = require('node:test');
const assert = require('node:assert/strict');
const { restrictDemoAdmin, DEMO_CONTENT_PERMISSIONS } = require('../../scripts/restrict-demo-admin.cjs');

function fixture(owner) {
  const calls = [];
  const client = { query: async (sql, params) => {
    calls.push({ sql, params });
    if (sql.includes('FROM admin_roles')) return { rows: [{ id: 1, code: 'strapi-super-admin' }, { id: 2, code: 'strapi-editor' }] };
    if (sql.includes('SELECT u.id')) return { rows: owner ? [owner] : [] };
    if (sql.includes('FROM admin_users WHERE email')) return { rows: [{ id: 7 }] };
    if (sql.startsWith('INSERT INTO admin_permissions ')) return { rows: [{ id: 10 }] };
    return { rows: [] };
  } };
  return { client, calls };
}

test('never demote the sole admin without a private active Super Admin', async () => {
  const { client, calls } = fixture();
  await assert.rejects(restrictDemoAdmin(client, 'owner@example.com'), /private Super Admin/);
  assert.equal(calls.some(x => x.sql.startsWith('DELETE')), false);
  assert.ok(calls.some(x => x.sql === 'ROLLBACK'));
  await assert.rejects(restrictDemoAdmin(client, 'demo@firm.kr'), /private owner/);
});

test('demo content grants cover only the four collections, no account, token or schema administration', () => {
  assert.equal(DEMO_CONTENT_PERMISSIONS.length, 16);
  assert.ok(DEMO_CONTENT_PERMISSIONS.every(permission => permission.action.startsWith('plugin::content-manager.explorer.') && permission.properties.fields.length > 0));
  assert.ok(DEMO_CONTENT_PERMISSIONS.every(permission => !permission.action.endsWith('.delete')));
});

test('restrict only demo roles and sessions, preserving the active owner', async () => {
  const { client, calls } = fixture({ id: 8, is_active: true, super_admin: true });
  await restrictDemoAdmin(client, 'owner@example.com');
  const deletes = calls.filter(x => x.sql.startsWith('DELETE'));
  assert.equal(deletes.length, 2);
  assert.deepEqual(deletes[0].params, [7]);
  assert.deepEqual(deletes[1].params, ['7', 'admin']);
  assert.ok(calls.some(x => x.sql.startsWith('INSERT INTO admin_users_roles_lnk') && x.params[1] === 2));
  assert.ok(calls.some(x => x.sql === 'COMMIT'));
});
