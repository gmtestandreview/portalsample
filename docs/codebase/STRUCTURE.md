# Codebase Structure

## 1) Top-Level Map

| Path                  | Responsibility                                                                                                                                         |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ClientApp/src/`      | Portal application source: routes, framework layouts, reusable components, auth, API clients, storage, schemas, styles, analytics, and instrumentation |
| `tests/unit/`         | Vitest unit tests                                                                                                                                      |
| `tests/e2e/`          | Playwright-BDD features, steps, and route coverage                                                                                                     |
| `tests/api-contract/` | API contract tests                                                                                                                                     |
| `quality/`            | Quality regression tests and their Vitest config                                                                                                       |
| `scripts/`            | Build, validation, and repository tooling                                                                                                              |
| `.storybook/`         | Storybook configuration and shared preview setup                                                                                                       |
| `docs/`               | Architecture, testing, migration, and codebase documentation                                                                                           |
| `.github/workflows/`  | GitHub Actions CI configuration                                                                                                                        |

The repository also contains generated/vendor and local tooling data. Do not use
those directories as application source conventions.

## 2) Entry Points

- `react-router.config.ts` selects `ClientApp/src` as the app directory, `dist`
  as the build directory, and disables SSR.
- `ClientApp/src/routes.ts` registers file-based `layout()`, `route()`, and
  `index()` entries.
- `ClientApp/src/entry.client.tsx` initializes MSAL and Trusted Types before
  hydrating the router.
- `ClientApp/src/root.tsx` defines the document shell, runtime `/env.js` load,
  route outlet, scripts, and fallback UI.
- The old baseline paths `ClientApp/src/index.tsx` and `ClientApp/src/App.tsx`
  are not current entry points.

## 3) Module Boundaries

| Area                                           | Responsibility                                               |
| ---------------------------------------------- | ------------------------------------------------------------ |
| `ClientApp/src/routes/`                        | Page-level workflows grouped by portal domain                |
| `ClientApp/src/frameworkRoutes/`               | Public/authenticated layouts and route error pages           |
| `ClientApp/src/components/`                    | Shared UI, form controls, dialogs, and wizard infrastructure |
| `ClientApp/src/authentication/`                | MSAL setup, account provider/hooks, and auth guard           |
| `ClientApp/src/api/`                           | NSwag-generated REST client (`web-api-client.ts`)            |
| `ClientApp/src/validationSchemas/`             | Yup schemas and custom validators                            |
| `ClientApp/src/storage/`                       | Typed browser-storage helpers and persisted UI state         |
| `ClientApp/src/instrumentation/`, `analytics/` | Application Insights logging and Google Analytics            |
| `ClientApp/src/styles/`                        | Global styles, Bootstrap shim, and NMI SCSS                  |
| `tests/`, `quality/`                           | Unit, browser, contract, and regression checks               |

## 4) Naming and Organization Rules

- Route modules use domain folders such as `account/`, `acceptQuote/`,
  `requestForQuote/`, and `ta/`; the route registry maps URL patterns to those
  modules in `ClientApp/src/routes.ts`.
- Shared form controls use `Rhf*` names, for example
  `ClientApp/src/components/Inputs/`.
- React route layouts and components use `.tsx`; supporting utilities and
  schemas use `.ts`.
- TypeScript aliases are defined in `tsconfig.json`: `@/*` maps to
  `ClientApp/src/*`.
- Generated API code is marked in `ClientApp/src/api/web-api-client.ts`; do not
  infer handwritten conventions from that file.

## 5) Evidence

- `react-router.config.ts`
- `ClientApp/src/routes.ts`
- `ClientApp/src/entry.client.tsx`
- `ClientApp/src/root.tsx`
- `ClientApp/src/frameworkRoutes/`
- `ClientApp/src/routes/`
- `ClientApp/src/components/`
- `ClientApp/src/storage/`
- `tsconfig.json`
- `tests/unit/`, `tests/e2e/`, `tests/api-contract/`, `quality/`

## Further reading

For the detailed workspace inventory and key-file guidance, see
[`../STRUCTURE.md`](../STRUCTURE.md).
