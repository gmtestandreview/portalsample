import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

// Use new URL('../package.json', import.meta.url) to resolve the path relative to this module.
// This ensures compatibility with ES modules and works cross-platform.
const packageJson = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);
const { scripts } = packageJson;

const TEST_E2E_SCRIPT =
  'npm run test:e2e:browser && npm run test:storybook:coverage';

const EXPECTED_TEST_ALL_SCRIPT = `npm run check && npm run test:unit:coverage && npm run test:storybook && npm run build && npm run verify:vite && npm run test:quality:regression && npm run test:e2e && npm run test:api-contract`;

test('canonical validation workflows are present', () => {
  for (const scriptName of [
    'check',
    'verify:vite',
    'test:script-contract',
    'test:all',
    'test:e2e:browser',
  ]) {
    assert.ok(Object.hasOwn(scripts, scriptName), `${scriptName} must exist`);
  }

  assert.equal(scripts['test:all'], EXPECTED_TEST_ALL_SCRIPT);

  for (const removedAlias of [
    'start',
    'format:source',
    'format:source:check',
    'test:unit-and-storybook',
    'build-storybook-docs',
  ]) {
    assert.equal(
      Object.hasOwn(scripts, removedAlias),
      false,
      `${removedAlias} should not be retained as a duplicate alias`,
    );
  }
});

test('full E2E retains the release closure contract', () => {
  assert.equal(scripts['test:e2e'], TEST_E2E_SCRIPT);
  for (const pattern of [
    /test:e2e:app/,
    /build-storybook/,
    /test:e2e:storybook/,
  ]) {
    assert.match(scripts['test:e2e:browser'], pattern);
  }
});

test('aggregate checks include the repository quality gates', () => {
  const includedScripts = new Set();
  const visitScript = (scriptName) => {
    if (includedScripts.has(scriptName)) return;
    includedScripts.add(scriptName);

    const scriptBody = scripts[scriptName];
    if (typeof scriptBody !== 'string') return;
    for (const [, dependency] of scriptBody.matchAll(/npm run ([\w:-]+)/g)) {
      if (Object.hasOwn(scripts, dependency)) visitScript(dependency);
    }
  };

  visitScript('check');

  for (const scriptName of [
    'type-check',
    'lint',
    'lint:mdx',
    'lint:rules',
    'validate:json',
  ]) {
    assert.ok(
      includedScripts.has(scriptName),
      `check must include npm run ${scriptName}, directly or through another script`,
    );
  }
});
