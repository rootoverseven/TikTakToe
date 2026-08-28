import { createRequire } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert';

const require = createRequire(import.meta.url);

test('repository declares vite as a dependency', () => {
  const pkg = require('../package.json');
  const viteDecl = pkg.devDependencies?.vite ?? pkg.dependencies?.vite;
  assert.ok(viteDecl, 'vite is declared in dependencies or devDependencies');
  assert.doesNotThrow(() => require.resolve('vite'), 'vite can be resolved from the workspace');
});