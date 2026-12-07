import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  readDirectorySync,
  readTextFileSync,
} from '../helpers/safeTestFilesystem';

const repoRoot = path.resolve(__dirname, '..', '..');

const read = (...segments: string[]) =>
  readTextFileSync(path.join(repoRoot, ...segments), repoRoot);
const readSource = (...segments: string[]) =>
  read('ClientApp', 'src', ...segments);

const normalizeRoutePaths = (rawPaths: (string | undefined)[]): string[] => {
  const uniquePaths = [
    ...new Set(
      rawPaths.filter(
        (routePath): routePath is string =>
          routePath !== undefined && routePath !== '*',
      ),
    ),
  ];
  if (rawPaths.includes('*')) uniquePaths.push('*');
  return uniquePaths;
};

describe('storybook migration inventory', () => {
  const overviewDoc = readSource('storybook', 'MigrationReadiness.docs.mdx');
  const coverageDoc = readSource('storybook', 'CoverageMatrix.docs.mdx');
  const routeDoc = readSource('routes', 'RouteInventory.docs.mdx');
  const componentDoc = readSource('components', 'ComponentInventory.docs.mdx');
  const authDoc = readSource('authentication', 'Authentication.docs.mdx');
  const validationDoc = readSource(
    'validationSchemas',
    'ValidationSchemas.docs.mdx',
  );
  const assetDoc = readSource('assets', 'AssetsAndMedia.docs.mdx');

  it('documents all migration artifact classes in the overview page', () => {
    expect.hasAssertions();

    expect([
      overviewDoc.includes('Routes and route wrappers'),
      overviewDoc.includes('Reusable components and component families'),
      overviewDoc.includes(
        'Authentication providers, guards, and account context contracts',
      ),
      overviewDoc.includes('Validation schemas and custom Yup extensions'),
      overviewDoc.includes(
        'Assets and media, including SVGs, fonts, and the MSW worker',
      ),
      overviewDoc.includes('Migration/Coverage Matrix'),
    ]).toStrictEqual([true, true, true, true, true, true]);
  });

  it('documents the current Storybook coverage baseline and closure plan', () => {
    expect.hasAssertions();

    expect([
      coverageDoc.includes('Route-level interactive stories'),
      coverageDoc.includes('Component Coverage Matrix'),
      coverageDoc.includes('Platform Coverage Matrix'),
      coverageDoc.includes('Plan to Reach Full Coverage'),
      coverageDoc.includes('Inputs'),
      coverageDoc.includes('Dashboard'),
    ]).toStrictEqual([true, true, true, true, true, true]);
  });

  it('documents every App route path in the route inventory page', () => {
    expect.hasAssertions();

    const routeConfigSource = readSource('routes.ts');
    const routePaths = Array.from(
      routeConfigSource.matchAll(/\broute\(\s*['"]([^'"]+)['"]/gu),
      (match) => match[1],
    ).filter((routePath): routePath is string => routePath !== undefined);
    const rawPaths = [
      ...routePaths.map((routePath) =>
        routePath === '*' ? '*' : `/${routePath}`,
      ),
      ...(/\bindex\(\s*['"]/u.exec(routeConfigSource) ? ['/'] : []),
    ];
    const uniquePaths = normalizeRoutePaths(rawPaths);

    expect(uniquePaths.length).toBeGreaterThan(20);

    uniquePaths.forEach((routePath) => {
      // The doc may record a parent + wildcard-child route as 'path/*'.
      const inDoc =
        routeDoc.includes(`['\`${routePath}\`',`) ||
        routeDoc.includes(`['\`${routePath}/*\`',`);

      expect(
        inDoc,
        `"${routePath}" not documented in RouteInventory.docs.mdx`,
      ).toBe(true);
    });
  });

  it('documents every top-level component family directory', () => {
    expect.hasAssertions();

    const componentDirectories = readDirectorySync(
      path.join(repoRoot, 'ClientApp', 'src', 'components'),
      repoRoot,
    )
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
      .map((entry) => entry.name);
    const componentTableRows = componentDoc
      .split(/\r?\n/)
      .map((line) => line.split('|').map((cell) => cell.trim()));

    componentDirectories.forEach((directory) => {
      expect(
        componentTableRows.some((cells) => cells.includes(`\`${directory}\``)),
        `"${directory}" not documented in ComponentInventory.docs.mdx`,
      ).toBe(true);
    });
  });

  it('documents every authentication source file', () => {
    expect.hasAssertions();

    const authFiles = readDirectorySync(
      path.join(repoRoot, 'ClientApp', 'src', 'authentication'),
      repoRoot,
    ).filter(
      (entry) =>
        entry.isFile() &&
        (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) &&
        !entry.name.endsWith('.stories.tsx'),
    );

    authFiles.forEach((entry) => {
      expect(authDoc).toContain(`\`${entry.name}\``);
    });
  });

  it('documents the validation schema files and custom Yup methods', () => {
    expect.hasAssertions();

    [
      'common.ts',
      'addressValidation.ts',
      'contactValidation.ts',
      'yupExtensions/index.ts',
      'yupExtensions/stringExtensions.ts',
      'fixedDigits',
      'phone',
      'allowedFormat',
      'nameAllowedFormat',
      'minEntered',
      'maxLength',
    ].forEach((entry) => {
      expect(validationDoc).toContain(`\`${entry}\``);
    });
  });

  it('documents the asset, font, and worker files required for migration', () => {
    expect.hasAssertions();

    [
      'GovCrest.svg',
      'DI_CoatOfArms.svg',
      'Stepper.svg',
      'fonts/PublicSans-Regular.ttf',
      'fonts/PublicSans-Bold.ttf',
      'fonts/nmi-iconfonts.woff',
      'fonts/fonts.css',
      'fonts/nmi-iconfonts.css',
      'static/css/styles/index.scss',
      'static/css/styles/_media-print.scss',
      'public/mockServiceWorker.js',
    ].forEach((entry) => {
      expect(assetDoc).toContain(`\`${entry}\``);
    });
  });
});
