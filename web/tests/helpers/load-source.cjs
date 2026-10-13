const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
module.exports = function loadSource(relative, mocks = {}) {
  const filename = path.resolve(__dirname, '../../src', relative);
  const mod = new Module(filename, module);
  mod.filename = filename;
  mod.paths = Module._nodeModulePaths(path.dirname(filename));
  const baseRequire = mod.require.bind(mod);
  mod.require = name => {
    if (name in mocks) return mocks[name];
    if (name.startsWith('@/')) {
      const source = name.slice(2);
      for (const ext of ['.ts', '.tsx']) if (fs.existsSync(path.resolve(__dirname, '../../src', source + ext))) return module.exports(source + ext, mocks);
    }
    if (name.startsWith('.')) {
      const source = path.resolve(path.dirname(filename), name);
      for (const ext of ['.ts', '.tsx']) if (fs.existsSync(source + ext)) return module.exports(source + ext, mocks);
    }
    return baseRequire(name);
  };
  mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, filename);
  return mod.exports;
};
