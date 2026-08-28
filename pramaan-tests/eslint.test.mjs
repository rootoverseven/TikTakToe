import { describe, it } from 'node:test';
import assert from 'node:assert';

describe('eslint 10 flat config API', () => {
  it('uses the installed ESLint class to lint code', async () => {
    const { ESLint } = await import('eslint');
    assert.equal(typeof ESLint, 'function');

    const { default: pkg } = await import('../package.json', { with: { type: 'json' } });
    assert.ok(
      (pkg.devDependencies && pkg.devDependencies.eslint) ||
      (pkg.dependencies && pkg.dependencies.eslint),
      'eslint is declared as a dependency'
    );

    const eslint = new ESLint({
      overrideConfigFile: true,
      overrideConfig: {
        languageOptions: {
          ecmaVersion: 2022,
          sourceType: 'module',
        },
        rules: {
          'no-undef': 'error',
        },
      },
    });

    const [result] = await eslint.lintText('undefinedVariable;\n', { filePath: 'test.js' });
    assert.ok(result, 'lintText returned a result');
    assert.ok(
      result.messages.some((m) => m.ruleId === 'no-undef'),
      'no-undef rule reported a problem'
    );
  });
});