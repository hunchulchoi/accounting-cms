// Schema contract tests for the 4 core collections (issue 5 / docs/01 §4)
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const schemaPath = (api) =>
  path.join(root, 'src', 'api', api, 'content-types', api, 'schema.json');
const load = (api) => JSON.parse(fs.readFileSync(schemaPath(api), 'utf8'));
const attrs = (api) => load(api).attributes;

test('insight collection has required fields', () => {
  const a = attrs('insight');
  assert.equal(a.title.type, 'string');
  assert.equal(a.slug.type, 'uid');
  assert.equal(a.slug.targetField, 'title');
  assert.equal(a.category.type, 'enumeration');
  assert.ok(a.category.enum.length >= 3, 'category enum needs tax/audit/advisory etc.');
  assert.equal(a.thumbnail.type, 'media');
  assert.equal(a.content.type, 'richtext');
  assert.equal(a.excerpt.type, 'text');
  assert.equal(a.author.type, 'relation');
  assert.equal(a.author.target, 'api::member.member');
});

test('member collection has required fields', () => {
  const a = attrs('member');
  assert.equal(a.name.type, 'string');
  assert.equal(a.nameEn.type, 'string');
  assert.equal(a.role.type, 'enumeration');
  assert.equal(a.photo.type, 'media');
  assert.equal(a.email.type, 'email');
  assert.ok(['richtext', 'text'].includes(a.bio.type));
  assert.equal(a.specialties.type, 'component');
  assert.equal(a.sortOrder.type, 'integer');
});

test('history collection has required fields', () => {
  const a = attrs('history');
  assert.equal(a.year.type, 'integer');
  assert.equal(a.month.type, 'integer');
  assert.ok(['text', 'string'].includes(a.description.type));
  assert.equal(a.isMajor.type, 'boolean');
});

test('popup collection has required fields', () => {
  const a = attrs('popup');
  assert.equal(a.title.type, 'string');
  assert.equal(a.image.type, 'media');
  assert.notEqual(a.image.required, true, 'banner-type popups may omit image');
  assert.equal(a.linkUrl.type, 'string');
  assert.equal(a.startAt.type, 'datetime');
  assert.equal(a.endAt.type, 'datetime');
  assert.equal(a.isActive.type, 'boolean');
  assert.equal(a.displayType.type, 'enumeration');
});

test('every api has core router/controller/service boilerplate', () => {
  for (const api of ['insight', 'member', 'history', 'popup']) {
    for (const kind of ['routes', 'controllers', 'services']) {
      const f = path.join(root, 'src', 'api', api, kind, `${api}.ts`);
      assert.ok(fs.existsSync(f), `missing ${f}`);
    }
  }
});
