import type { Config } from '@react-router/dev/config';

// React Router 8 made the former `future.v8_*` flags (middleware, split route
// modules, Vite Environment API, pass-through requests, trailing-slash-aware
// data requests) the default behaviour, so none of them is configured here.
export default {
  appDirectory: 'ClientApp/src',
  buildDirectory: 'dist',
  ssr: false,
} satisfies Config;
