import { defineMain } from '@storybook/react-vite/node';
import remarkGfm from 'remark-gfm';
import type { PluginOption } from 'vite';
import { clientDirectives } from './clientDirectives.ts';
import { onLog } from './rollupOnLog.ts';
import {
  APPLICATION_VENDOR_CHUNK_GROUPS,
  SASS_PREPROCESSOR_OPTIONS,
} from '../storybook-vite-policies.ts';

// The Chromatic addon registers as a Storybook test provider. In development,
// that makes the component-test runner start a remote Chromatic build as well,
// which can exhaust Node's heap before the tests finish starting. Keep the
// provider in production builds, where the visual-test workflow is supported.
const isStorybookDevelopment = process.env['NODE_ENV'] !== 'production';

const excludeReactRouterFrameworkPlugins = (
  plugins: PluginOption[] = [],
): PluginOption[] =>
  plugins.flatMap((plugin) => {
    if (Array.isArray(plugin)) {
      return excludeReactRouterFrameworkPlugins(plugin);
    }

    const pluginName =
      typeof plugin === 'object' &&
      plugin !== null &&
      'name' in plugin &&
      typeof plugin.name === 'string'
        ? plugin.name
        : undefined;

    return pluginName?.startsWith('react-router') || pluginName === 'prerender'
      ? []
      : [plugin];
  });

export default defineMain({
  framework: '@storybook/react-vite',

  stories: [
    '../.storybook/*.mdx',
    '../ClientApp/src/**/*.mdx',
    '../ClientApp/src/**/*.stories.tsx',
  ],

  features: {
    changeDetection: true,
    componentsManifest: true,
    experimentalReview: true,
  },

  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      compilerOptions: {
        allowSyntheticDefaultImports: false,
        esModuleInterop: false,
      },
      include: [
        'ClientApp/src/components/**/*.tsx',
        'ClientApp/src/routes/**/*.tsx',
      ],
      shouldExtractLiteralValuesFromEnum: true,
      exclude: ['**/*.stories.tsx', '**/.storybook/**'],
      propFilter: (prop) =>
        prop.parent ? !prop.parent.fileName.includes('node_modules') : true,
    },
  },

  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-links',
    '@storybook/addon-vitest',
    ...(!isStorybookDevelopment ? ['@chromatic-com/storybook'] : []),
    {
      name: '@storybook/addon-docs',
      options: {
        // Do not nest `docs` here: the addon preset reads options.docs as the
        // --docs CLI flag, and any object is truthy, which forces docs-only mode.
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
    {
      name: '@storybook/addon-mcp',
      options: {
        toolsets: {
          dev: true,
          docs: true,
          test: true,
        },
      },
    },
    'storybook-addon-remix-react-router',
    'storybook-addon-code-editor',
    'storybook-addon-oversight',
  ],

  docs: {
    defaultName: 'Documentation',
    docsMode: false,
  },

  // ClientApp/public owns the MSW worker and captured portal assets.
  staticDirs: ['../ClientApp/public'],

  async viteFinal(viteConfig) {
    const { mergeConfig } = await import('vite');

    // Bootstrap 5 still uses Sass APIs that emit deprecation warnings. Keep
    // this compatibility layer until Bootstrap 6 enables a complete @use
    // migration. The build settings below isolate the preview runtime and
    // preserve Storybook's client directive on each output chunk.
    // Storybook has no React Router framework config. These app plugins
    // require Vite's configFile to create their child compiler, which the
    // Storybook builder does not provide.
    const storybookViteConfig = {
      ...viteConfig,
      plugins: excludeReactRouterFrameworkPlugins(viteConfig.plugins),
    };

    return mergeConfig(storybookViteConfig, {
      plugins: [clientDirectives()],
      server: {
        watch: {
          // Build output lives inside the project root. A running dev server
          // otherwise watches storybook-static, and on Windows those watch
          // handles race the build's staticDirs copy (ENOENT on chmod/utime),
          // which breaks `storybook:verify:docs` while `npm run storybook` runs.
          ignored: ['**/storybook-static/**'],
        },
      },
      css: {
        preprocessorOptions: {
          scss: {
            ...SASS_PREPROCESSOR_OPTIONS,
          },
        },
      },
      build: {
        // Storybook's generated iframe includes the preview runtime and is
        // currently just over 1 MB minified. Keep warnings enabled for chunks
        // materially larger than that known baseline.
        chunkSizeWarningLimit: 1152,
        // `onLog` drops vendor `INVALID_ANNOTATION` / `PLUGIN_TIMINGS`
        // noise and forwards everything else untouched. Extracted to
        // ./rollupOnLog so the pass-through guarantee is unit-tested.
        rolldownOptions: {
          onLog,
          // Preserve the client boundary on every browser-only Storybook chunk.
          // Module markers are hoisted by clientDirectives, not log-filtered.
          output: {
            banner: '"use client";',
            // Keep initialization order when moving the prebuilt runtime into
            // its own chunk. All other modules retain automatic splitting.
            // https://rolldown.rs/reference/OutputOptions.codeSplitting
            strictExecutionOrder: true,
            codeSplitting: {
              groups: [
                ...APPLICATION_VENDOR_CHUNK_GROUPS,
                {
                  name: 'storybook-runtime',
                  test: /[\\/]node_modules[\\/]storybook[\\/]dist[\\/]preview[\\/]runtime\.js$/,
                },
              ],
            },
          },
        },
      },
    });
  },
});
