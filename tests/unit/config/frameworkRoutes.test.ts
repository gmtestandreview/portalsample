import { describe, expect, it } from 'vitest';

import routes from '@/routes';

const childrenForLayout = (file: string) => {
  const layout = routes.find((entry) => entry.file === file);

  if (!layout || !('children' in layout)) {
    throw new Error(`Expected route layout for ${file}`);
  }

  return layout.children;
};

const routePairs = (entries: typeof routes) =>
  entries.flatMap((entry) =>
    'path' in entry ? [[entry.path, entry.file] as const] : [],
  );

describe('framework route configuration', () => {
  it('keeps public pages inside the public layout', () => {
    expect.hasAssertions();

    const publicChildren = childrenForLayout(
      './frameworkRoutes/publicLayout.tsx',
    );

    expect(
      publicChildren.some(
        (entry) =>
          'index' in entry &&
          entry.index &&
          entry.file === './components/Home.tsx',
      ),
    ).toBe(true);
    expect(routePairs(publicChildren)).toContainEqual([
      'help-guide',
      './routes/help-guide/index.tsx',
    ]);
  });

  it('keeps authenticated status routes inside the authenticated layout', () => {
    expect.hasAssertions();

    const errorRoutes = routePairs(
      childrenForLayout('./frameworkRoutes/authenticatedLayout.tsx'),
    ).filter(([path]) =>
      [
        'conflict',
        'forbidden',
        'no-longer-available',
        'unprocessable',
        'precondition-failed',
        'service-unavailable',
      ].includes(path),
    );

    expect(errorRoutes).toStrictEqual([
      ['conflict', './frameworkRoutes/errors/conflict.tsx'],
      ['forbidden', './frameworkRoutes/errors/forbidden.tsx'],
      ['no-longer-available', './frameworkRoutes/errors/noLongerAvailable.tsx'],
      ['unprocessable', './frameworkRoutes/errors/unprocessable.tsx'],
      [
        'precondition-failed',
        './frameworkRoutes/errors/preconditionFailed.tsx',
      ],
      [
        'service-unavailable',
        './frameworkRoutes/errors/serviceUnavailable.tsx',
      ],
    ]);
  });

  it('keeps the global error routes outside layouts', () => {
    expect.hasAssertions();

    expect(routePairs(routes)).toStrictEqual([
      ['sign-out', './routes/sign-out/index.tsx'],
      ['server-error', './frameworkRoutes/errors/serverError.tsx'],
      ['not-found', './frameworkRoutes/errors/notFound.tsx'],
      ['*', './frameworkRoutes/errors/notFoundCatchall.tsx'],
    ]);
  });
});
