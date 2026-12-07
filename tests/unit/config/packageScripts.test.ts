import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

interface PackageManifest {
  scripts: Record<string, string>;
}

const scripts = (
  JSON.parse(readFileSync('package.json', 'utf8')) as PackageManifest
).scripts;

describe('package formatting scripts', () => {
  it('defines repo-wide formatting commands', () => {
    expect.assertions(2);

    expect(scripts['format']).toBe('oxfmt');
    expect(scripts['format:check']).toBe('oxfmt --check');
  });

  it('runs ESLint before formatting in the quality scripts', () => {
    expect.assertions(4);

    expect(scripts['lint:eslint']).toContain('eslint ');
    expect(scripts['lint']).toBe(
      'npm run lint:eslint && npm run format:check && npm run lint:mdx && npm run lint:rules && npm run type-check && npm run validate:json && npm run lint:bootstrap-ratchet',
    );
    expect(scripts['lint:bootstrap-ratchet']).toBe(
      'node scripts/bootstrap-ratchet.mjs',
    );
    expect(scripts['lint:fix']).toBe(
      'npm run lint:eslint -- --fix && npm run format && npm run lint:rules:fix && npm run lint:mdx',
    );
  });

  it('runs the Bootstrap ratchet in test:ci', () => {
    expect.assertions(1);

    expect(scripts['test:ci']).toContain('npm run lint:bootstrap-ratchet');
  });

  it('defines scoped formatting and reproducible lint and TypeScript diagnostics', () => {
    expect.assertions(3);

    expect(scripts['type-check:diagnostics']).toBe(
      'node scripts/type-check-diagnostics.mjs --out reports/typescript/diagnostics.json',
    );
    expect(scripts['lint:diagnostics']).toBe(
      'node scripts/lint-diagnostics.mjs --out reports/eslint/diagnostics.json',
    );
    expect(scripts['test:lint:diagnostics']).toBe(
      'node --test scripts/lint-diagnostics.test.mjs',
    );
  });

  it('includes Storybook JavaScript sources in the ESLint glob', () => {
    expect.assertions(1);

    expect(scripts['lint:eslint']).toContain(
      '.storybook/**/*.{ts,tsx,js,jsx,mjs}',
    );
  });

  it('covers maintained root, script, and quality sources in the ESLint contract', () => {
    expect.hasAssertions();

    const lintCommand = scripts['lint:eslint'] ?? '';

    expect(lintCommand).toContain('eslint.config.mjs');
    expect(
      [
        'ClientApp/env.js',
        'remark.config.mjs',
        'test-import.mjs',
        'scripts/**/*.{js,mjs,ts,mts}',
        'quality/**/*.{js,mjs,ts,mts}',
        'storybook-vite-policies.ts',
        'runtime-env-fixtures.ts',
        'vitest.shims.d.ts',
      ].every((fragment) => lintCommand.includes(fragment)),
    ).toBe(true);
  });

  it('routes migration-check through the Storybook build wrapper', () => {
    expect.assertions(3);

    expect(scripts['build-storybook']).toContain(
      'scripts/run-storybook-build.mjs build',
    );
    expect(scripts['migration-check']).toContain('npm run build-storybook');
    expect(scripts['migration-check']).not.toContain(
      './node_modules/storybook/dist/bin/dispatcher.js build',
    );
  });
});
