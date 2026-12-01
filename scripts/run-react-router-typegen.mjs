// Requires Node.js v14.8.0 or later for top-level await support.
// See: https://nodejs.org/api/esm.html#esm_top_level_await

import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repositoryRoot = path.dirname(
  path.dirname(fileURLToPath(import.meta.url)),
);
const cliPath = path.join(
  repositoryRoot,
  'node_modules',
  '@react-router',
  'dev',
  'bin.js',
);

// `react-router typegen` resolves vite.config.mts in production mode, which
// requires VITE_ENVIRONMENT. Typegen only reads the route config, so force a
// non-deploying mode to keep type-check runnable without a build environment.
process.env.VITE_ENVIRONMENT = 'development';
// Overwrite process.argv to simulate CLI invocation for react-router typegen,
// ensuring the correct arguments are passed when running as a script.
process.argv = [process.argv[0], cliPath, 'typegen', ...process.argv.slice(2)];

await import(pathToFileURL(cliPath).href);

await import(pathToFileURL(cliPath).href);
