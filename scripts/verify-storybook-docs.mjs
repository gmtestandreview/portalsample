import { resolve } from 'node:path';
import process from 'node:process';
import {
  listDirectory,
  pathExists,
  readTextFile,
  safePath,
} from './safe-file-io.mjs';

const root = process.cwd();
const staticDir = resolve(root, 'storybook-static');

const ownedPath = (parent, candidate) => {
  try {
    return safePath(candidate, parent);
  } catch {
    throw new Error(`path escapes owned Storybook directory: ${candidate}`);
  }
};

const readOwnedFile = async (parent, filePath) => {
  const safePath = ownedPath(parent, filePath);
  // safePath is confined to the generated/source tree selected by this verifier.
  return readTextFile(safePath, parent);
};

const readOwnedDirectory = async (parent, directoryPath) => {
  const safePath = ownedPath(parent, directoryPath);
  // safePath is confined to the generated/source tree selected by this verifier.
  return listDirectory(safePath, { withFileTypes: true }, parent);
};

const requiredFiles = ['index.html', 'iframe.html', 'index.json'];

for (const file of requiredFiles) {
  if (!pathExists(resolve(staticDir, file), staticDir)) {
    throw new Error(`Required Storybook file is missing: ${file}`);
  }
}

const index = JSON.parse(
  await readOwnedFile(staticDir, resolve(staticDir, 'index.json')),
);

const entries = Object.values(index.entries ?? {});

if (entries.length === 0) {
  throw new Error('Storybook index contains no entries.');
}

const docsEntries = entries.filter((entry) => entry.type === 'docs');
const storyEntries = entries.filter((entry) => entry.type === 'story');

if (docsEntries.length === 0) {
  throw new Error('Storybook index contains no documentation entries.');
}

if (storyEntries.length === 0) {
  throw new Error('Storybook index contains no story entries.');
}

const hasDocumentationSection = docsEntries.some((entry) =>
  String(entry.title ?? '').startsWith('Documentation/'),
);

if (!hasDocumentationSection) {
  throw new Error(
    'Expected at least one standalone Documentation/* MDX entry.',
  );
}

const docsEntryIds = new Set(docsEntries.map((entry) => String(entry.id)));
const docsSourceDirs = ['.storybook', 'ClientApp/src'];

const readDocsSources = async (dir) => {
  const readDirectorySources = async (current) => {
    const children = await readOwnedDirectory(root, current);
    const results = await Promise.all(
      children.map((child) => {
        const childPath = resolve(current, child.name);

        if (child.isDirectory()) {
          return readDirectorySources(childPath);
        }

        return Promise.resolve(
          /\.(?:md|mdx)$/iu.test(child.name) ? [childPath] : [],
        );
      }),
    );

    return results.flat();
  };

  return readDirectorySources(resolve(root, dir));
};

const markdownLinkPattern =
  /\]\((\/docs\/[^)\s]+)\)|href=["'](\/docs\/[^"']+)["']/gu;
const internalDocsLinkFailures = [];

const docsSources = (
  await Promise.all(docsSourceDirs.map(readDocsSources))
).flat();
const docsSourceContents = await Promise.all(
  docsSources.map(async (sourceFile) => ({
    sourceFile,
    source: await readOwnedFile(root, sourceFile),
  })),
);

for (const { sourceFile, source } of docsSourceContents) {
  for (const match of source.matchAll(markdownLinkPattern)) {
    const href = match[1] ?? match[2];
    const docsId = href
      .slice('/docs/'.length)
      .split(/[?#]/u, 1)[0]
      .replace(/\/$/u, '');

    if (!docsEntryIds.has(docsId)) {
      internalDocsLinkFailures.push(`${sourceFile}: ${href}`);
    }
  }
}

if (internalDocsLinkFailures.length > 0) {
  throw new Error(
    `Internal Storybook docs links that do not resolve in generated index.json:\n  ${internalDocsLinkFailures.join('\n  ')}`,
  );
}

const manifest = JSON.parse(
  await readOwnedFile(
    staticDir,
    resolve(staticDir, 'manifests/components.json'),
  ),
);

/**
 * Storybook 11 stores each component's docgen result in its own snapshot and
 * leaves only a `$ref` in components.json. Merge the snapshot back so `path`
 * and `error` read the same as in the inline manifest format.
 */
const resolveDocgenSnapshot = async (component) => {
  const reference = component.docgen?.$ref;

  if (reference === undefined) {
    return component;
  }

  const [snapshotPath, pointer = ''] = reference.split('#');
  const snapshot = JSON.parse(
    await readOwnedFile(
      staticDir,
      resolve(staticDir, 'manifests', snapshotPath),
    ),
  );
  const componentId = pointer.split('/').at(-1) ?? component.id;
  const snapshotComponent = Object.entries(snapshot.components ?? {}).find(
    ([id]) => id === componentId,
  )?.[1];

  return { ...component, ...snapshotComponent };
};

const components = await Promise.all(
  Object.values(manifest.components ?? {}).map(resolveDocgenSnapshot),
);

if (components.length === 0) {
  throw new Error('Storybook component manifest contains no components.');
}

const reusableComponentStoryPrefix = './ClientApp/src/components/';
const documentedComponentIds = new Set(
  docsEntries.map((entry) => String(entry.id).replace(/--documentation$/u, '')),
);
const reusableComponents = components.filter(
  (component) =>
    String(component.path ?? '').startsWith(reusableComponentStoryPrefix) &&
    documentedComponentIds.has(component.id),
);

if (reusableComponents.length === 0) {
  throw new Error(
    'Storybook component manifest contains no reusable components.',
  );
}

/** Route galleries are documented and tested as pages, not reusable component APIs. */
const routePageStoryPrefix = './ClientApp/src/routes/';
const routePageComponents = components.filter((component) =>
  String(component.path ?? '').startsWith(routePageStoryPrefix),
);
const acceptedRoutePageDocgenExceptions = new Map([
  [
    'routes-exportcoverage',
    'route coverage gallery: stories mount distinct route exports, so the group has no single reusable component API',
  ],
]);
const staleAcceptedRoutePageDocgenExceptions = [
  ...acceptedRoutePageDocgenExceptions.keys(),
].filter(
  (componentId) =>
    !routePageComponents.some((component) => component.id === componentId),
);

if (staleAcceptedRoutePageDocgenExceptions.length > 0) {
  throw new Error(
    `Stale accepted route/page docgen exceptions (remove or re-audit):\n  ${staleAcceptedRoutePageDocgenExceptions.join('\n  ')}`,
  );
}

const docgenFailures = reusableComponents
  .filter((component) => component.error)
  .map(
    (component) =>
      `${component.name} (${component.id}): ${component.error.name}`,
  );

if (docgenFailures.length > 0) {
  throw new Error(
    `Components without generated prop metadata:\n  ${docgenFailures.join('\n  ')}`,
  );
}

const statusPill = reusableComponents.find(
  (component) => component.id === 'components-pill',
);
const statusPillProps = statusPill?.reactComponentMeta?.props ?? {};
const expectedStatusPillProps = {
  status: {
    required: true,
    type: 'string',
    description:
      'Workflow status whose label and semantic colour are displayed.',
  },
  className: {
    required: false,
    type: 'string',
    description: 'Optional CSS classes applied to the rendered badge.',
  },
};
const statusPillMetadataFailures = Object.entries(expectedStatusPillProps)
  .filter(([name, expected]) => {
    const actual =
      name === 'status' ? statusPillProps.status : statusPillProps.className;

    return (
      actual?.required !== expected.required ||
      actual?.type?.name !== expected.type ||
      !actual?.description?.startsWith(expected.description) ||
      actual?.defaultValue !== null
    );
  })
  .map(([name]) => name);

if (statusPillMetadataFailures.length > 0) {
  throw new Error(
    `StatusPill Autodocs metadata does not match its public props: ${statusPillMetadataFailures.join(', ')}`,
  );
}

console.warn(
  JSON.stringify(
    {
      totalEntries: entries.length,
      docsEntries: docsEntries.length,
      storyEntries: storyEntries.length,
      validatedInternalDocsLinks: true,
      documentationSection: hasDocumentationSection,
      components: components.length,
      reusableComponents: reusableComponents.length,
      routeAndPageComponents: components.length - reusableComponents.length,
      acceptedRoutePageDocgenExceptions: Object.fromEntries(
        acceptedRoutePageDocgenExceptions,
      ),
    },
    null,
    2,
  ),
);
