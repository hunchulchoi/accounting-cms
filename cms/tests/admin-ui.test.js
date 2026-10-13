const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { MemoryRouter } = require('react-router-dom');

// Compile actual admin modules; substitute Strapi context and decorative icons.
const icon = props => React.createElement('svg', props);
const iconMocks = { Feather: icon, User: icon, Clock: icon, Bell: icon, ArrowRight: icon };
function loadAdmin(file, mocks) {
  const filename = path.resolve(__dirname, '../src/admin', file);
  const output = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText;
  const mod = new Module(filename, module);
  mod.filename = filename;
  mod.paths = Module._nodeModulePaths(path.dirname(filename));
  const baseRequire = mod.require.bind(mod);
  mod.require = name => name === '@strapi/icons' ? iconMocks : name in mocks ? mocks[name] : baseRequire(name);
  mod._compile(output, filename);
  return mod.exports;
}

test('registration replaces only the homepage and adds RBAC protected content shortcuts', () => {
  const routes = [{ index: true, lazy: () => {} }, { path: 'settings/*' }, { path: 'content-manager/*' }];
  const links = [];
  const app = loadAdmin('app.tsx', { './theme': { theme: {} }, './brand.svg': 'brand.svg' }).default;
  let updated;
  app.register({ addMenuLink: link => links.push(link), router: { addRoute: reduce => updated = reduce(routes) } });
  assert.equal(updated.length, routes.length);
  assert.equal(updated[1], routes[1]);
  assert.equal(updated[2], routes[2]);
  assert.equal(typeof updated[0].lazy, 'function');
  assert.equal(links.length, 4);
  for (const link of links) {
    assert.match(link.to, /^\/content-manager\/collection-types\/api::/);
    assert.equal(link.permissions[0].action, 'plugin::content-manager.explorer.read');
    assert.match(link.permissions[0].subject, /^api::/);
  }
  assert.deepEqual(app.config.locales, ['ko']);
  assert.equal(app.config.tutorials, false);
  assert.equal(app.config.notifications.releases, false);
  assert.equal(app.config.translations.en['global.home'], '운영 홈');
  assert.equal(app.config.translations.en['global.settings'], '설정');
});

function home(allowedActions, isLoading = false, error) {
  const { default: Home } = loadAdmin('OperatorHome.tsx', {
    '@strapi/strapi/admin': {
      useRBAC: permissions => ({
        allowedActions: Object.fromEntries(['read', 'create'].map(action => [
          `can${action[0].toUpperCase()}${action.slice(1)}`,
          permissions.some(permission => {
            const id = permission.subject.split('.')[1];
            return permission.action.endsWith(`.${action}`) && allowedActions[`can${action[0].toUpperCase()}${action.slice(1)}${id[0].toUpperCase()}${id.slice(1)}`];
          }),
        ])), isLoading, error,
      }),
      Page: { Loading: () => React.createElement('p', null, 'loading'), Error: () => React.createElement('p', null, 'error') },
    },
  });
  return renderToStaticMarkup(React.createElement(MemoryRouter, null, React.createElement(Home)));
}

test('operator homepage renders permitted lists and creation actions only', () => {
  const html = home({ canReadInsight: true, canCreateInsight: false, canReadMember: true, canCreateMember: true });
  assert.match(html, /api::insight.insight/);
  assert.match(html, /api::member.member\/create/);
  assert.doesNotMatch(html, /api::insight.insight\/create/);
  assert.doesNotMatch(html, /api::popup.popup|api::history.history/);
  assert.match(html, /발행/);
});

test('homepage handles loading, permission failure, and accounts without content access', () => {
  assert.match(home({}, true), /loading/);
  assert.match(home({}, false, new Error('denied')), /error/);
  const empty = home({});
  assert.match(empty, /콘텐츠 접근 권한/);
  assert.doesNotMatch(empty, /href="\/content-manager/);
});

test('self hosted admin hides promotional flags and cloud plugin by default, with explicit opt in', () => {
  const admin = loadAdmin('../../config/admin.ts', {}).default;
  const plugins = loadAdmin('../../config/plugins.ts', {}).default;
  const env = Object.assign((key, fallback) => fallback, { bool: (key, fallback) => fallback });
  assert.deepEqual(admin({ env }).flags, { nps: false, promoteEE: false, docLinks: false });
  assert.equal(plugins({ env })['strapi-cloud'].enabled, false);
  const enabledEnv = Object.assign((key, fallback) => fallback, { bool: () => true });
  assert.equal(admin({ env: enabledEnv }).flags.promoteEE, true);
  assert.equal(plugins({ env: enabledEnv })['strapi-cloud'].enabled, true);
});
