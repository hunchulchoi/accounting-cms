const { test } = require('node:test');
const assert = require('node:assert/strict');
const { ADMIN_LAYOUTS, ensureAdminLayouts } = require('../dist/src/bootstrap/admin-layouts.js');

function fixture(failUid) {
  const applied = new Map();
  const writes = [];
  const original = {
    settings: { pageSize: 25, filterable: true },
    metadatas: { title: { edit: { editable: false }, list: { sortable: true } }, updatedAt: { list: { sortable: true } } },
    layouts: { list: ['id'], edit: [] },
    options: { custom: true },
  };
  const service = {
    findConfiguration: async () => structuredClone(original),
    updateConfiguration: async (model, config) => {
      if (model.uid === failUid) throw new Error('write failed');
      writes.push({ uid: model.uid, config });
    },
  };
  const strapi = {
    contentTypes: Object.fromEntries(Object.keys(ADMIN_LAYOUTS).filter(x => x.startsWith('api::')).map(uid => [uid, { uid }])),
    components: { 'member.expertise': { uid: 'member.expertise' } },
    plugin: name => { assert.equal(name, 'content-manager'); return { service: () => service }; },
    store: () => ({ get: async ({ key }) => applied.get(key), set: async ({ key, value }) => applied.set(key, value) }),
  };
  return { strapi, applied, writes };
}

test('operator layouts cover every editable domain field with Korean labels', () => {
  for (const [uid, layout] of Object.entries(ADMIN_LAYOUTS)) {
    const name = uid.startsWith('api::') ? uid.split('.')[1] : null;
    const schema = name ? require(`../src/api/${name}/content-types/${name}/schema.json`) : require('../src/components/member/expertise.json');
    const fields = layout.rows.flat().map(field => field.name);
    assert.equal(new Set(fields).size, fields.length, uid);
    assert.deepEqual([...fields].sort(), Object.keys(schema.attributes).sort(), uid);
    for (const row of layout.rows) assert.ok(row.reduce((sum, field) => sum + field.size, 0) <= 12);
    for (const field of fields) assert.match(layout.fields[field].label, /[가-힣]/);
    for (const field of layout.list) assert.ok(schema.attributes[field] || field === 'updatedAt');
  }
});

test('layouts apply once, preserve field capabilities, and allow later operator edits', async () => {
  const { strapi, writes } = fixture();
  await ensureAdminLayouts(strapi);
  assert.equal(writes.length, 5);
  const insight = writes.find(x => x.uid === 'api::insight.insight').config;
  assert.equal(insight.settings.filterable, true);
  assert.equal(insight.settings.pageSize, 10);
  assert.equal(insight.metadatas.title.edit.editable, false);
  assert.equal(insight.metadatas.title.edit.label, '제목');
  assert.equal(insight.metadatas.title.list.sortable, true);
  assert.equal(insight.options.custom, true);
  assert.equal(insight.settings.mainField, 'title');
  await ensureAdminLayouts(strapi);
  assert.equal(writes.length, 5, 'do not reset configured layouts at every boot');
});

test('failed configuration is retryable, completed configurations stay untouched', async () => {
  const fixtureData = fixture('api::member.member');
  await assert.rejects(ensureAdminLayouts(fixtureData.strapi), /write failed/);
  assert.equal(fixtureData.applied.has('api::member.member'), false);
  assert.ok(fixtureData.writes.length > 0);
});
