import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { playwright } from '@vitest/browser-playwright';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { defineConfig } from 'vitest/config';
import { storybookCoverageConfig } from './vitest.storybook.coverage.ts';
import { storybookVitestRuntimePlugin } from './vitest.storybook.runtime.ts';

const dirname = path.dirname(fileURLToPath(import.meta.url));
// Fixed port below the Windows dynamic range (49152+); the excluded TCP ranges
// (netsh int ipv4 show excludedportrange) shift between boots and cover 50xxx-62xxx.
const storybookBrowserApi = {
  host: '127.0.0.1',
  port: 47005,
} as const;

/**
 * Vitest config for running Storybook story play-function tests in isolation.
 *
 * Usage:
 *   npm run test:storybook          (single run)
 *   npm run test:storybook:watch    (watch mode)
 *
 * The storybookTest plugin compiles stories via the Storybook Vite pipeline and
 * executes their play() functions in Chromium through Vitest Browser Mode.
 */
export default defineConfig({
  plugins: [
    storybookTest({ configDir: path.join(dirname, '.storybook') }),
    storybookVitestRuntimePlugin,
  ],
  // Prebundle these dependencies before Browser Mode starts. Discovering them
  // during a run makes Vite reload the test module, which can cause Vitest to
  // evaluate a story outside an active suite.
  optimizeDeps: {
    include: [
      'msw-storybook-addon/preview',
      '@internationalized/date',
      'react-aria-components/I18nProvider',
      '@azure/msal-browser/redirect-bridge',
      '@react-router/dev/routes',
      'react-router/dom',
    ],
  },
  // Browser Mode serves optimized dependencies from Storybook's cache. Keep
  // React and React DOM on one module instance or hooks lose their dispatcher.
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  test: {
    name: 'storybook',
    api: storybookBrowserApi,
    // Single run unless `--watch` is passed (see `test:storybook:watch`).
    // A resident watch process here accumulates the Vite module graph and
    // v8 coverage data in Browser Mode until it exhausts the Node heap.
    watch: false,
    globals: true,
    setupFiles: ['./vitest.storybook.setup.ts'],
    testTimeout: 15000,
    coverage: storybookCoverageConfig,
    maxWorkers: 1,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({}),
      instances: [{ browser: 'chromium' }],
    },
  },
});
