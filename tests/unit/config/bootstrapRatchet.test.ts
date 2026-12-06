import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import {
  isBootstrapSpecifier,
  scanSourceText,
  validateBaseline,
  validateBaselineFormat,
  validateNoLoosening,
} from '../../../scripts/bootstrap-ratchet.mjs';

const readFixture = (name: string): string => {
  switch (name) {
    case 'import-forms.ts.fixture':
      return readFileSync(
        'tests/fixtures/bootstrap-ratchet/import-forms.ts.fixture',
        'utf8',
      );
    case 'style-forms.scss.fixture':
      return readFileSync(
        'tests/fixtures/bootstrap-ratchet/style-forms.scss.fixture',
        'utf8',
      );
    case 'content.mdx.fixture':
      return readFileSync(
        'tests/fixtures/bootstrap-ratchet/content.mdx.fixture',
        'utf8',
      );
    case 'class-forms.tsx.fixture':
      return readFileSync(
        'tests/fixtures/bootstrap-ratchet/class-forms.tsx.fixture',
        'utf8',
      );
    default:
      throw new Error(`Unknown Bootstrap ratchet fixture: ${name}`);
  }
};

describe('bootstrap ratchet scanner', () => {
  it('matches only the two package roots and their subpaths', () => {
    expect.assertions(5);

    expect(isBootstrapSpecifier('bootstrap')).toBe(true);
    expect(isBootstrapSpecifier('bootstrap/scss/bootstrap')).toBe(true);
    expect(isBootstrapSpecifier('react-bootstrap')).toBe(true);
    expect(isBootstrapSpecifier('bootstrap-icons')).toBe(false);
    expect(isBootstrapSpecifier('react-bootstrap-legacy')).toBe(false);
  });

  it('blocks exact root package dependencies without matching similarly named packages', () => {
    expect.assertions(1);

    const result = scanSourceText(
      'package.json',
      JSON.stringify({
        dependencies: {
          bootstrap: '5.0.0',
          'bootstrap-icons': '1.0.0',
          reactBootstrapExtra: '1.0.0',
          'react-bootstrap': '2.0.0',
          'react-bootstrap-extra': '1.0.0',
        },
      }),
    );

    expect(result.imports.map(({ specifier }) => specifier)).toStrictEqual([
      'bootstrap',
      'react-bootstrap',
    ]);
  });

  it('collects import forms and sorted bindings with the TypeScript AST', () => {
    expect.assertions(1);

    const result = scanSourceText(
      'tests/fixtures/import-forms.tsx',
      readFixture('import-forms.ts.fixture'),
    );

    expect.assertions(1);
    expect(result.imports).toStrictEqual([
      {
        file: 'tests/fixtures/import-forms.tsx',
        specifier: 'bootstrap',
        form: 'import-type-query',
        importedNames: [],
        count: 1,
      },
      {
        file: 'tests/fixtures/import-forms.tsx',
        specifier: 'react-bootstrap',
        form: 're-export',
        importedNames: ['Dropdown'],
        count: 1,
      },
      {
        file: 'tests/fixtures/import-forms.tsx',
        specifier: 'react-bootstrap',
        form: 'static-import',
        importedNames: ['Alert', 'Modal', 'default'],
        count: 2,
      },
      {
        file: 'tests/fixtures/import-forms.tsx',
        specifier: 'react-bootstrap',
        form: 'vi.mock',
        importedNames: [],
        count: 1,
      },
      {
        file: 'tests/fixtures/import-forms.tsx',
        specifier: 'react-bootstrap/Accordion',
        form: 'dynamic-import',
        importedNames: [],
        count: 1,
      },
      {
        file: 'tests/fixtures/import-forms.tsx',
        specifier: 'react-bootstrap/Button',
        form: 'type-import',
        importedNames: ['ButtonProps'],
        count: 1,
      },
      {
        file: 'tests/fixtures/import-forms.tsx',
        specifier: 'react-bootstrap/InputGroup',
        form: 'type-re-export',
        importedNames: ['InputGroupProps'],
        count: 1,
      },
      {
        file: 'tests/fixtures/import-forms.tsx',
        specifier: 'react-bootstrap/Modal',
        form: 'require',
        importedNames: ['*', 'Modal'],
        count: 2,
      },
    ]);
  });

  it('scans Sass use, forward and import tokens while ignoring comments and other packages', () => {
    expect.assertions(1);

    const result = scanSourceText(
      'ClientApp/src/styles/_bootstrap-import.scss',
      readFixture('style-forms.scss.fixture'),
    );

    expect.assertions(1);
    expect(result.imports).toStrictEqual([
      {
        file: 'ClientApp/src/styles/_bootstrap-import.scss',
        specifier: 'bootstrap/scss/bootstrap',
        form: 'sass-use',
        importedNames: [],
        count: 1,
      },
      {
        file: 'ClientApp/src/styles/_bootstrap-import.scss',
        specifier: 'bootstrap/scss/extra',
        form: 'sass-import',
        importedNames: [],
        count: 1,
      },
      {
        file: 'ClientApp/src/styles/_bootstrap-import.scss',
        specifier: 'bootstrap/scss/utilities',
        form: 'sass-forward',
        importedNames: [],
        count: 1,
      },
      {
        file: 'ClientApp/src/styles/_bootstrap-import.scss',
        specifier: 'react-bootstrap/theme',
        form: 'sass-import',
        importedNames: [],
        count: 1,
      },
    ]);
  });

  it('scans MDX ESM and fenced code with the TypeScript parser', () => {
    expect.assertions(2);

    const result = scanSourceText(
      'docs/example.mdx',
      readFixture('content.mdx.fixture'),
      new Set(['d-flex']),
    );

    expect(result.imports.map(({ specifier }) => specifier)).toStrictEqual([
      'react-bootstrap',
      'react-bootstrap/Button',
    ]);
    expect(result.classes).toStrictEqual([
      { file: 'docs/example.mdx', token: 'd-flex', count: 1 },
    ]);
  });

  it('collects Bootstrap className tokens including static template segments', () => {
    expect.assertions(1);

    const result = scanSourceText(
      'tests/fixtures/class-forms.tsx',
      readFixture('class-forms.tsx.fixture'),
      new Set(['d-flex', 'gap-2', 'mt-2', 'd-md-flex', 'd-none', 'text-body']),
    );

    expect.assertions(1);
    expect(result.classes).toStrictEqual([
      { file: 'tests/fixtures/class-forms.tsx', token: 'd-flex', count: 1 },
      { file: 'tests/fixtures/class-forms.tsx', token: 'd-md-flex', count: 1 },
      { file: 'tests/fixtures/class-forms.tsx', token: 'd-none', count: 1 },
      { file: 'tests/fixtures/class-forms.tsx', token: 'gap-2', count: 1 },
      { file: 'tests/fixtures/class-forms.tsx', token: 'mt-2', count: 1 },
      { file: 'tests/fixtures/class-forms.tsx', token: 'text-body', count: 1 },
    ]);
  });

  it('reports unbaselined and stale entries', () => {
    expect.assertions(2);

    const current = scanSourceText(
      'ClientApp/src/example.tsx',
      "import { Modal, Alert } from 'react-bootstrap';",
    );
    const baseline = {
      imports: [
        {
          file: 'ClientApp/src/example.tsx',
          specifier: 'react-bootstrap',
          form: 'static-import',
          importedNames: ['Modal'],
          count: 1,
        },
        {
          file: 'ClientApp/src/removed.tsx',
          specifier: 'react-bootstrap/Alert',
          form: 'static-import',
          importedNames: ['Alert'],
          count: 1,
        },
      ],
      classes: [],
    };

    expect(validateBaseline(current, baseline)).toStrictEqual([
      expect.stringContaining('Alert'),
      expect.stringContaining('removed.tsx'),
    ]);
    expect(
      validateNoLoosening(baseline, { imports: baseline.imports, classes: [] }),
    ).toStrictEqual([]);
  });

  it('rejects baseline entries that add a binding beyond main', () => {
    expect.assertions(1);

    const baseline = {
      imports: [
        {
          file: 'ClientApp/src/example.tsx',
          specifier: 'react-bootstrap',
          form: 'static-import',
          importedNames: ['Alert', 'Modal'],
          count: 1,
        },
      ],
      classes: [],
    };
    const main = {
      imports: [
        {
          file: 'ClientApp/src/example.tsx',
          specifier: 'react-bootstrap',
          form: 'static-import',
          importedNames: ['Modal'],
          count: 1,
        },
      ],
      classes: [],
    };

    expect(validateNoLoosening(baseline, main)).toStrictEqual([
      expect.stringContaining('Alert'),
    ]);
  });

  it('rejects class additions beyond main and malformed line-numbered baselines', () => {
    expect.assertions(2);

    const baseline = {
      imports: [],
      classes: [
        { file: 'ClientApp/src/example.tsx', token: 'd-flex', count: 1 },
      ],
    };
    const main = { imports: [], classes: [] };

    expect(validateNoLoosening(baseline, main)).toStrictEqual([
      expect.stringContaining('example.tsx — d-flex'),
    ]);
    expect(
      validateBaselineFormat({
        version: 1,
        imports: [
          {
            file: 'ClientApp/src/example.tsx',
            specifier: 'react-bootstrap',
            form: 'static-import',
            importedNames: ['Modal'],
            count: 1,
            line: 12,
          },
        ],
        classes: [],
      }),
    ).toStrictEqual([expect.stringContaining('documented fields')]);
  });
});
