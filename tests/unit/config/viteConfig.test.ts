import path from 'node:path';
import { describe, expect, it, onTestFinished, vi } from 'vitest';

import { readTextFileSync } from '../../helpers/safeTestFilesystem';

vi.mock('@react-router/dev/vite', () => ({
  reactRouter: () => ({ name: 'react-router' }),
}));

interface VitePlugin {
  name: string;
  transformIndexHtml?: (html: string) => string;
  configureServer?: (server: unknown) => (() => void) | undefined;
  resolveId?: (source: string) => unknown;
}

interface ViteConfig {
  base: string;
  publicDir: string;
  define: Record<string, string>;
  plugins: VitePlugin[];
  resolve: {
    alias: Record<string, string>;
  };
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: string[];
        quietDeps: boolean;
        silenceDeprecations: string[];
      };
    };
  };
  server: {
    port: number;
    open: boolean;
  };
  build: {
    outDir: string;
    emptyOutDir: boolean;
    sourcemap: boolean;
    rolldownOptions: {
      output: {
        entryFileNames: string;
        chunkFileNames: string;
        assetFileNames: (assetInfo: {
          name?: string;
          names?: string[];
        }) => string;
        codeSplitting: {
          groups: {
            name: string;
            test: RegExp;
          }[];
        };
      };
    };
  };
  modulePreload: {
    resolveDependencies: (
      filename: string,
      dependencies: string[],
      options: { hostId: string; hostType: 'html' | 'js' },
    ) => string[];
  };
}

interface RedirectViteConfig {
  build: {
    outDir: string;
    emptyOutDir: boolean;
    rolldownOptions: {
      input: Record<string, string>;
      output: {
        entryFileNames: string;
        chunkFileNames: string;
      };
    };
  };
}

let config: ViteConfig;
let configFn: (env: { command: string; mode: string }) => ViteConfig;
const repositoryRoot = path.resolve(import.meta.dirname, '../../..');
const readEnv = (key: string): string | undefined => {
  const value: unknown = Object.getOwnPropertyDescriptor(
    process.env,
    key,
  )?.value;
  return typeof value === 'string' ? value : undefined;
};
const writeEnv = (key: string, value: string): void => {
  Reflect.set(process.env, key, value);
};
const deleteEnv = (key: string): void => {
  Reflect.deleteProperty(process.env, key);
};

const captureEnvironment = () =>
  new Map(
    Object.keys(TEST_ENVIRONMENT).map((key) => [key, readEnv(key)] as const),
  );

const applyTestEnvironment = () => {
  for (const [key, value] of Object.entries(TEST_ENVIRONMENT)) {
    writeEnv(key, value);
  }
};

const restoreEnvironment = (previous: Map<string, string | undefined>) => {
  for (const [key, value] of previous) {
    if (value === undefined) deleteEnv(key);
    else writeEnv(key, value);
  }
};

const migrationDesign = readTextFileSync(
  path.join(repositoryRoot, 'docs/specs/2026-10-20-webpack-to-vite-design.md'),
  repositoryRoot,
);
const legacyToViteMapping = [
  ...migrationDesign.matchAll(/^\|[^\S\n]*`([^`]+)`[^\S\n]*\|(.*)\|$/gmu),
].map(([, legacyName, viteName]) => ({
  legacyName,
  viteName: viteName?.trim().replaceAll('`', ''),
}));
const viteEnvironmentNames = legacyToViteMapping
  .map(({ viteName }) => viteName)
  .filter((name) => name?.startsWith('VITE_'));
const envSource = readTextFileSync(
  path.join(repositoryRoot, 'ClientApp/src/env.ts'),
  repositoryRoot,
);
const tsconfig = JSON.parse(
  readTextFileSync(path.join(repositoryRoot, 'tsconfig.json'), repositoryRoot),
) as { exclude: string[] };
const CLIENT_ID_WITH_REPLACEMENT_TOKENS = "literal-$&-$'-$`";
const ESCAPED_CLIENT_ID = 'literal-$&amp;-$&#39;-$`';
const TEST_ENVIRONMENT = {
  VITE_B2C_CLIENTID: CLIENT_ID_WITH_REPLACEMENT_TOKENS,
  VITE_B2C_AUTHORITY: 'test-authority',
  VITE_B2C_KNOWN_AUTHORITIES: 'test-known',
  VITE_B2C_POST_LOGOUT_REDIRECT_URL: 'test-logout',
  VITE_B2C_READ_SCOPE: 'test-read',
  VITE_B2C_USER_IMPERSONATION_SCOPE: 'test-impersonation',
  VITE_B2C_REDIRECT_URL: 'test-redirect',
  VITE_EXTERNAL_REDIRECT_URL: 'test-external',
  VITE_APPINSIGHTS_INSTRUMENTATIONKEY: 'test-insights',
  VITE_APPINSIGHTS_CONN_STRING: 'test-conn',
  VITE_GA_TRACKINGID: 'test-ga',
  VITE_ENVIRONMENT: 'development',
};
const ENVIRONMENT_TEMPLATE_HTML = [
  '<%= VITE_B2C_CLIENTID %>',
  '<%= VITE_B2C_AUTHORITY %>',
  '<%= VITE_B2C_KNOWN_AUTHORITIES %>',
  '<%= VITE_B2C_POST_LOGOUT_REDIRECT_URL %>',
  '<%= VITE_B2C_READ_SCOPE %>',
  '<%= VITE_B2C_USER_IMPERSONATION_SCOPE %>',
  '<%= VITE_B2C_REDIRECT_URL %>',
  '<%= VITE_EXTERNAL_REDIRECT_URL %>',
  '<%= VITE_APPINSIGHTS_INSTRUMENTATIONKEY %>',
  '<%= VITE_APPINSIGHTS_CONN_STRING %>',
  '<%= VITE_GA_TRACKINGID %>',
  '<%= VITE_ENVIRONMENT %>',
].join('\n');

const viteConfigModule = (async () => {
  const previous = captureEnvironment();
  applyTestEnvironment();
  try {
    const mod = await import('../../../vite.config.mts');
    configFn = mod.default as (env: {
      command: string;
      mode: string;
    }) => ViteConfig;
  } finally {
    restoreEnvironment(previous);
  }
})();

await viteConfigModule;

const redirectViteConfigModule =
  await import('../../../vite.redirect.config.mts');
const redirectViteConfig =
  redirectViteConfigModule.default as RedirectViteConfig;

const prepareViteConfigTest = () => {
  const previous = captureEnvironment();
  applyTestEnvironment();
  config = configFn({ command: 'serve', mode: 'development' });
  onTestFinished(() => {
    restoreEnvironment(previous);
  });
};

describe('vite config', () => {
  it('makes the root base and output cleanup explicit', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    expect(config.base).toBe('/');
    expect(config.build.outDir).toBe('dist');
    expect(config.build.emptyOutDir).toBe(true);
  });

  it('defines the Vite environment contract for application code', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    expect(config.define['import.meta.env.VITE_ENVIRONMENT']).toBe(
      JSON.stringify('development'),
    );
  });

  it('serves static assets from ClientApp/public', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    expect(config.publicDir).toBe('ClientApp/public');
  });

  it('resolves the @ alias to ClientApp/src', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    expect(config.resolve.alias['@']).toMatch(/ClientApp[\\/]src$/);
  });

  it('blocks legacy generated and vendor paths from application imports', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const blockedPathsPlugin = config.plugins.find(
      (plugin) => plugin.name === 'blocked-generated-paths',
    );

    expect(blockedPathsPlugin).toBeDefined();
    expect(() => blockedPathsPlugin?.resolveId?.('ClientApp/src/main')).toThrow(
      /blocked/i,
    );
    expect(() =>
      blockedPathsPlugin?.resolveId?.(
        'ClientApp/src/parent/node_modules/module',
      ),
    ).toThrow(/blocked/i);
    expect(() =>
      blockedPathsPlugin?.resolveId?.('ClientApp/src/external/vendor'),
    ).toThrow(/blocked/i);
    expect(blockedPathsPlugin?.resolveId?.('@/components/Button')).toBeNull();
  });

  it('preserves the TypeScript exclusion policy for generated and vendored code', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    expect(tsconfig.exclude).toStrictEqual([
      'ClientApp/src/api/web-api-client.ts',
      'ClientApp/src/parent/node_modules',
      'ClientApp/src/parent/packages',
      'ClientApp/src/external',
      'ClientApp/source-map-http-downloads',
      'ClientApp/webpack',
      'node_modules',
      'dist',
      'dist/client',
      'storybook-static',
    ]);
  });

  it('configures SCSS with deprecation silencing and node_modules load path', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const scss = config.css.preprocessorOptions.scss;

    expect(scss.quietDeps).toBe(true);
    expect(scss.silenceDeprecations).toStrictEqual([
      'import',
      'global-builtin',
      'color-functions',
      'if-function',
    ]);
    expect(scss.loadPaths).toStrictEqual([
      expect.stringContaining('node_modules'),
    ]);
  });

  it('filters module preloads for the standalone redirect entry', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const dependencies = [
      '/js/auth.abc.js',
      '/js/rolldown-runtime.abc.js',
      '/js/modulepreload-polyfill.abc.js',
      '/js/app.abc.js',
    ];

    expect(
      config.modulePreload.resolveDependencies('redirect.js', dependencies, {
        hostId: '/redirect.html',
        hostType: 'html',
      }),
    ).toStrictEqual(dependencies.slice(0, 3));
    expect(
      config.modulePreload.resolveDependencies('app.js', dependencies, {
        hostId: '/index.html',
        hostType: 'html',
      }),
    ).toStrictEqual(dependencies);
  });

  it('keeps the redirect entry in its separate hashed build config', () => {
    expect.hasAssertions();

    const { build } = redirectViteConfig;
    const { input, output } = build.rolldownOptions;

    expect([
      build.outDir,
      build.emptyOutDir,
      Object.keys(input),
      input['redirect']?.endsWith('redirect.html') ?? false,
      output.entryFileNames,
      output.chunkFileNames,
    ]).toStrictEqual([
      'dist/client',
      false,
      ['redirect'],
      true,
      'js/[name].[hash:8].js',
      'js/[name].[hash:8].js',
    ]);
  });

  it('produces hashed output in the js/ and assets/ directories', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const output = config.build.rolldownOptions.output;

    expect(output.entryFileNames).toContain('[hash');
    expect(output.chunkFileNames).toContain('[hash');
    expect(output.assetFileNames).toBeTypeOf('function');
  });

  it('routes generated assets to compatibility directories', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const assetFileNames = config.build.rolldownOptions.output.assetFileNames;

    expect(assetFileNames({ name: 'main.css' })).toBe(
      'css/[name].[hash:8][extname]',
    );
    expect(assetFileNames({ name: 'logo.svg' })).toBe('images/[name][extname]');
    expect(assetFileNames({ name: 'brand.woff2' })).toBe(
      'fonts/[name][extname]',
    );
    expect(assetFileNames({ name: 'NMI-tile.png' })).toBe(
      'assets/[name].[hash:8][extname]',
    );
  });

  it('generates source maps for production builds', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    expect(config.build.sourcemap).toBe(true);
  });

  it('splits vendor dependencies into focused Rolldown groups', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const output = config.build.rolldownOptions.output;
    const groups = output.codeSplitting.groups;

    expect(output).not.toHaveProperty('manualChunks');
    expect(groups.map(({ name }) => name)).toStrictEqual([
      'react-runtime',
      'auth',
      'forms',
      'ui',
      'utilities',
    ]);

    const matches = (groupName: string, moduleId: string) =>
      groups.find(({ name }) => name === groupName)?.test.test(moduleId);

    expect([
      matches('react-runtime', '/node_modules/react/index.js'),
      matches('react-runtime', '/node_modules/react-dom/client.js'),
      matches('react-runtime', '/node_modules/react-router/index.js'),
      matches('auth', '/node_modules/@azure/msal-react/index.js'),
      matches('forms', '/node_modules/yup/index.js'),
      matches('ui', '/node_modules/react-bootstrap/index.js'),
      matches('utilities', '/node_modules/lodash/get.js'),
      matches('utilities', '/node_modules/date-fns/index.js'),
      matches(
        'react-runtime',
        '/ClientApp/src/authentication/redirectBridge.ts',
      ),
    ]).toStrictEqual([true, true, true, true, true, true, true, true, false]);
  });

  it('keeps the complete legacy-to-Vite mapping synchronized with the design', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    expect(legacyToViteMapping).toStrictEqual([
      { legacyName: 'REACT_APP_B2C_CLIENTID', viteName: 'VITE_B2C_CLIENTID' },
      { legacyName: 'REACT_APP_B2C_AUTHORITY', viteName: 'VITE_B2C_AUTHORITY' },
      {
        legacyName: 'REACT_APP_B2C_KNOWN_AUTHORITIES',
        viteName: 'VITE_B2C_KNOWN_AUTHORITIES',
      },
      {
        legacyName: 'REACT_APP_B2C_POST_LOGOUT_REDIRECT_URL',
        viteName: 'VITE_B2C_POST_LOGOUT_REDIRECT_URL',
      },
      {
        legacyName: 'REACT_APP_B2C_READ_SCOPE',
        viteName: 'VITE_B2C_READ_SCOPE',
      },
      {
        legacyName: 'REACT_APP_B2C_USER_IMPERSONATION_SCOPE',
        viteName: 'VITE_B2C_USER_IMPERSONATION_SCOPE',
      },
      {
        legacyName: 'REACT_APP_B2C_REDIRECT_URL',
        viteName: 'VITE_B2C_REDIRECT_URL',
      },
      {
        legacyName: 'EXTERNAL_REDIRECT_URL',
        viteName: 'VITE_EXTERNAL_REDIRECT_URL',
      },
      {
        legacyName: 'REACT_APP_APPINSIGHTS_INSTRUMENTATIONKEY',
        viteName: 'VITE_APPINSIGHTS_INSTRUMENTATIONKEY',
      },
      {
        legacyName: 'REACT_APP_APPINSIGHTS_CONN_STRING',
        viteName: 'VITE_APPINSIGHTS_CONN_STRING',
      },
      { legacyName: 'REACT_APP_GA_TRACKINGID', viteName: 'VITE_GA_TRACKINGID' },
      { legacyName: 'REACT_APP_ENVIRONMENT', viteName: 'VITE_ENVIRONMENT' },
      {
        legacyName: 'process.env.NODE_ENV',
        viteName: 'import.meta.env.MODE / DEV / PROD',
      },
    ]);

    for (const viteName of viteEnvironmentNames) {
      expect(envSource).toContain(`import.meta.env.${viteName ?? ''}`);
    }
  });

  it('includes the env template plugin for EJS variable injection', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const envPlugin = config.plugins.find(
      (plugin) => plugin.name === 'env-template',
    );

    expect(envPlugin).toBeDefined();
    expect(envPlugin?.transformIndexHtml).toStrictEqual(expect.any(Function));

    const result = envPlugin?.transformIndexHtml?.('<%= VITE_B2C_CLIENTID %>');

    expect(result).toBeDefined();
    expect(result).toBe(ESCAPED_CLIENT_ID);
  });

  it('includes the MSAL redirect CSP plugin for dev server', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const cspPlugin = config.plugins.find(
      (plugin) => plugin.name === 'msal-redirect-csp',
    );

    expect(cspPlugin).toBeDefined();
    expect(cspPlugin?.configureServer).toStrictEqual(expect.any(Function));
  });

  it('passes configured environment variables through the template plugin', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const envPlugin = config.plugins.find(
      (plugin) => plugin.name === 'env-template',
    );

    const transformedHtml = envPlugin?.transformIndexHtml?.(
      ENVIRONMENT_TEMPLATE_HTML,
    );

    for (const [key, value] of Object.entries(TEST_ENVIRONMENT)) {
      const containsPlaceholder =
        transformedHtml?.includes(`<%= ${key} %>`) ?? false;
      const expectedValue =
        key === 'VITE_B2C_CLIENTID' ? ESCAPED_CLIENT_ID : value;
      const containsConfiguredValue =
        transformedHtml?.includes(expectedValue) ?? false;

      expect(containsPlaceholder).toBe(false);
      expect(containsConfiguredValue).toBe(true);
    }
  });

  it('preserves explicit environment values for PoC builds', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const buildConfig = configFn({
      command: 'build',
      mode: 'production',
    });
    const envPlugin = buildConfig.plugins.find(
      (plugin) => plugin.name === 'env-template',
    );

    expect(envPlugin?.transformIndexHtml?.('<%= VITE_B2C_AUTHORITY %>')).toBe(
      'test-authority',
    );
  });

  it('substitutes VITE_ENVIRONMENT and defaults it for development serve mode', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const serveConfig = configFn({ command: 'serve', mode: 'development' });
    const envPlugin = serveConfig.plugins.find(
      (plugin) => plugin.name === 'env-template',
    );

    expect(envPlugin?.transformIndexHtml?.('<%= VITE_ENVIRONMENT %>')).toBe(
      'development',
    );

    writeEnv('VITE_ENVIRONMENT', 'production');
    const explicitConfig = configFn({ command: 'build', mode: 'production' });
    const explicitEnvPlugin = explicitConfig.plugins.find(
      (plugin) => plugin.name === 'env-template',
    );

    expect(
      explicitEnvPlugin?.transformIndexHtml?.('<%= VITE_ENVIRONMENT %>'),
    ).toBe('production');

    writeEnv('VITE_ENVIRONMENT', TEST_ENVIRONMENT.VITE_ENVIRONMENT);
  });

  it('uses development defaults only for serve mode and requires production environment input', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const requiredKeys = Object.keys(TEST_ENVIRONMENT);
    const previous = new Map(requiredKeys.map((key) => [key, readEnv(key)]));

    try {
      for (const [key, value] of Object.entries(TEST_ENVIRONMENT)) {
        writeEnv(key, value);
      }
      deleteEnv('VITE_ENVIRONMENT');
      deleteEnv('STORYBOOK_BUILD');

      const serveConfig = configFn({
        command: 'serve',
        mode: 'development',
      });
      const envPlugin = serveConfig.plugins.find(
        (plugin) => plugin.name === 'env-template',
      );

      expect(envPlugin?.transformIndexHtml?.('<%= VITE_ENVIRONMENT %>')).toBe(
        'development',
      );
      expect(() => configFn({ command: 'build', mode: 'production' })).toThrow(
        /VITE_ENVIRONMENT/i,
      );
      expect(() => configFn({ command: 'build', mode: 'staging' })).toThrow(
        /VITE_ENVIRONMENT/i,
      );
      expect(() => configFn({ command: 'build', mode: 'development' })).toThrow(
        /VITE_ENVIRONMENT/i,
      );
    } finally {
      for (const [key, value] of previous) {
        if (value === undefined) deleteEnv(key);
        else writeEnv(key, value);
      }
      for (const [key, value] of Object.entries(TEST_ENVIRONMENT)) {
        writeEnv(key, value);
      }
    }
  });

  it('sets the MSAL redirect bridge CSP headers for redirect.html requests', () => {
    expect.hasAssertions();

    prepareViteConfigTest();

    const cspPlugin = config.plugins.find(
      (plugin) => plugin.name === 'msal-redirect-csp',
    );

    const setHeader = vi.fn<(name: string, value: string) => void>();
    const response = {
      setHeader,
      removeHeader: vi.fn<(name: string) => void>(),
    };
    const next = vi.fn<() => void>();

    const middlewares = {
      use: vi.fn<(middleware: unknown) => void>(),
    };
    const server = { middlewares };

    const postConfigure = cspPlugin?.configureServer?.(server);

    expect(postConfigure).toStrictEqual(expect.any(Function));

    postConfigure?.();

    expect(middlewares.use).toHaveBeenCalledWith(expect.any(Function));

    const middleware = middlewares.use.mock.calls[0]?.[0] as (
      req: { url?: string },
      res: typeof response,
      cb: typeof next,
    ) => void;

    middleware({ url: '/redirect.html?code=redacted' }, response, next);

    response.setHeader('Cache-Control', 'no-cache');

    expect({
      setHeader: setHeader.mock.calls.slice(0, 2),
      removeHeader: response.removeHeader.mock.calls,
      next: next.mock.calls,
    }).toStrictEqual({
      setHeader: [
        ['Cache-Control', 'no-store'],
        [
          'Content-Security-Policy',
          "default-src 'none'; script-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-ancestors 'self'",
        ],
      ],
      removeHeader: [['Cross-Origin-Opener-Policy']],
      next: [[]],
    });

    setHeader.mockClear();
    response.removeHeader.mockClear();
    next.mockClear();
    middleware({ url: '/index.html' }, response, next);

    expect({
      setHeader: setHeader.mock.calls,
      removeHeader: response.removeHeader.mock.calls,
      next: next.mock.calls,
    }).toStrictEqual({
      setHeader: [],
      removeHeader: [],
      next: [[]],
    });
  });
});
