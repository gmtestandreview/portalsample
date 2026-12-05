# Project patterns

Read this before designing or editing application architecture, authentication,
routing, forms, validation, environment configuration, styles or UI. It
summarises patterns verified against the source; the long-form references are
[ARCHITECTURE.md](../ARCHITECTURE.md), [CONVENTIONS.md](../CONVENTIONS.md),
[STRUCTURE.md](../STRUCTURE.md), and [TESTING.md](../TESTING.md). For concise
repository onboarding, use the accepted [codebase knowledge set](../codebase/)
and its relevant [architecture](../codebase/ARCHITECTURE.md),
[structure](../codebase/STRUCTURE.md),
[conventions](../codebase/CONVENTIONS.md), and [testing](../codebase/TESTING.md)
pages. `docs/CODEMAPS/` is retained only as a historical baseline; do not use it
as current guidance.

## Source of truth

Several docs predate the React Router Framework Mode migration. They still
describe `ClientApp/src/App.tsx`, `ClientApp/src/index.tsx` and
`createBrowserRouter`; those files no longer exist. `AGENTS.md` states React
Router v7, while the active package and configuration indicate 8.5.3. Follow the
source and raise the policy mismatch for owner resolution. Trust the code:

| Concern                | Current location                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------- |
| Router configuration   | `react-router.config.ts` (`appDirectory: 'ClientApp/src'`, `ssr: false`, SPA mode) |
| Route inventory        | `ClientApp/src/routes.ts` (file-based `layout()` / `route()` / `index()` config)   |
| Document shell         | `ClientApp/src/root.tsx` (`Layout`, `Outlet`, `HydrateFallback`)                   |
| Client bootstrap       | `ClientApp/src/entry.client.tsx`                                                   |
| Auth and chrome layout | `ClientApp/src/frameworkRoutes/*Layout.tsx`                                        |
| Route modules          | `ClientApp/src/routes/**`                                                          |
| Route coverage         | `tests/e2e/route-coverage.ts`                                                      |

When a doc and the code disagree, follow the code and flag the doc. Do not edit
docs as a side effect of unrelated work.

## Key files

| File                            | Purpose                                                                                                                                                                                                                                                                          | Rules                                                                                                                                 |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `ClientApp/src/root.tsx`        | Document shell. `Layout` renders `<html>`, meta tags, `<script src='/env.js'>`, `<Scripts>` and `<ScrollRestoration>`. `Root` renders `<Outlet />`. `HydrateFallback` shows the loading spinner. Imports the global stylesheet `styles/index.scss`.                              | `/env.js` must load before app code reads `env`. Keep it in `<head>` ahead of `<Scripts>`. Do not add providers or data loading here. |
| `ClientApp/src/routes.ts`       | Route inventory: `layout()` groups routes under the public, authenticated or headerless layout in `frameworkRoutes/`.                                                                                                                                                            | A route registered here is the only way a page becomes reachable. Update `tests/e2e/route-coverage.ts` with it.                       |
| `ClientApp/src/env.ts`          | Resolves `EnvType` values from `window.*` runtime config first, then build-time `import.meta.env`. Reports missing required variables (telemetry keys are optional in development). Rejects `VITE_EXTERNAL_REDIRECT_URL` unless the host is `measurement.gov.au` or `localhost`. | The only way browser code reads configuration. Adding a variable means updating `EnvType`, the required list and both value sources.  |
| `ClientApp/env.js`              | Runtime configuration file. Assigns the `VITE_*` values onto `globalThis`. `vite.config.mts` emits it into the build output as `/env.js` so each environment can replace it without a rebuild.                                                                                   | Public client-side configuration only. Never add secrets or tokens.                                                                   |
| `ClientApp/src/trustedtypes.ts` | Creates the default Trusted Types policy; `createHTML` and `createScriptURL` sanitise through DOMPurify. `entry.client.tsx` calls it before rendering.                                                                                                                           | Keep it before the first render. Do not bypass it for HTML or script URL sinks.                                                       |
| `ClientApp/src/types.ts`        | Small shared types (`KeyValue`, `FilterKeys`, `InitialValue`) and the `HttpStatusCode` enum used by error routes and `ErrorDisplay`.                                                                                                                                             | Keep it to cross-cutting types. Feature types live beside their feature; API types come from the generated client.                    |

## Bootstrap and providers

`entry.client.tsx` awaits
`createStandardPublicClientApplication(configuration)`, creates the Trusted
Types policy, then hydrates:

```text
StrictMode
  └─ ErrorBoundary (App Insights react plugin)
       └─ MsalProvider
            └─ AccountProvider
                 └─ HydratedRouter
```

Keep `StrictMode` outermost and the `ErrorBoundary` outside MSAL so provider
failures are reported. Do not add providers, side effects or top-level `await`
elsewhere without checking this order.

## Routing and authentication

- Register a route in `routes.ts` under the right layout. Do not wrap routes in
  `<AuthenticatedElement>` by hand.
- `frameworkRoutes/publicLayout.tsx` is for public pages.
  `authenticatedLayout.tsx` wraps its children in `<AuthenticatedElement>` with
  header and footer. `authenticatedHeaderlessLayout.tsx` passes
  `displayHeaderAndFooter={false}` and is used by multi-step forms.
- `AuthenticatedElement` composes `PreConditions` (redirect gate plus modal
  orchestration), `MsalAuthenticationTemplate` and an `ErrorBoundary`. Its
  redirect behaviour is specified in
  [precondition-redirect-matrix.md](../architecture/precondition-redirect-matrix.md);
  reproduce it or change it deliberately.
- Any new, moved or re-parented route needs a review against
  `Route-security-review.instructions.md` and an entry in
  `tests/e2e/route-coverage.ts` (`app-bdd` or `storybook-bdd`).
- Read account state with `useAccountState()` and mutate with
  `useAccountDispatch()` from `authentication/hooks.tsx`. Never import
  `AccountStateCtx` or `AccountDispatchCtx` directly. Modal state uses
  `useModalState()` and `useModalDispatch()` from
  `components/modals/ModalContext.tsx`, available only below `PreConditions`.
- Route components set the title and body class through `useHtmlTitle` and
  `useBodyClass` (`components/Utilities/`).
- API calls go through the generated NSwag clients in `api/web-api-client.ts`
  (never edited by hand; see
  [nswag-regeneration.md](../architecture/nswag-regeneration.md)). Token
  acquisition is currently per call site with `acquireTokenSilent` and the
  `{ ...tokenRequest, account: accounts[0] }` contract. Preserve it; do not
  centralise it without an approved decision.

## Layer responsibilities

| Layer                 | Owns                                                   | Must not own                 |
| --------------------- | ------------------------------------------------------ | ---------------------------- |
| `routes/`             | Page orchestration, API calls, business and page state | Reusable UI primitives, auth |
| `components/forms/`   | Wizard engine, React Hook Form wrappers, guards        | API calls, business rules    |
| `components/` (other) | Reusable UI: inputs, layout, modals                    | Business logic, API calls    |
| `authentication/`     | MSAL config, account context, auth guard, hooks        | Domain logic, API calls      |
| `api/`                | Generated typed clients, bearer header injection       | State, UI                    |
| `validationSchemas/`  | Yup schemas and custom string validators               | API calls, React state       |
| `storage/`            | Typed session and local storage wrappers               | Business logic, rendering    |
| `instrumentation/`    | App Insights singleton, structured logging             | UI, routing                  |
| `utils/`              | Pure helpers (date, string, bytes, currency)           | Side effects, state          |

## Forms and validation

- All forms use React Hook Form with the `Rhf*` wrappers in `components/Inputs/`
  and `components/forms/RhfForm/`. The Formik migration is complete; do not add
  Formik or uncontrolled ad-hoc form state.
- Multi-step flows use `WizardForm` and `WizardStep` (`RhfWizardForm`,
  `RhfWizardRoutedStep`) with `validateHard` and `validateSoft` Yup schemas, via
  `wizardYupResolver.ts` and `saveAwareYupResolver.ts`. Do not build per-flow
  step engines.
- Use `<UnsavedFormPrompt>` for unsaved-change detection. Do not reimplement
  navigation guards.
- Yup schemas live in `validationSchemas/` or beside their route
  (`routes/<area>/validation.ts`). Files that call a custom string method must
  import the side-effect module; see
  [yup-extension-guard](../../.github/instructions/yup-extension-guard.instructions.md).
- Derive pure visibility and state synchronously during render. Do not use
  `useEffect` plus `setState` for derived values. Render must not write storage,
  call APIs or emit telemetry.

## Environment, storage and logging

- Browser runtime configuration is injected as `window.*` globals and read only
  through `env` from `ClientApp/src/env.ts`. Never use `process.env` in
  handwritten browser code. Prefer `globalThis` over `window` except where a
  browser-specific type or the runtime-config contract needs `window`.
- Cross-page and wizard state uses the typed wrappers in `storage/`
  (`sessionStorageCache.ts`, `localStorageCache.ts`, `usePersistedState.ts`). Do
  not call `sessionStorage` or `localStorage` directly. Never store auth tokens;
  MSAL owns token caching.
- Use the structured logger (`AppLogger`), not `console.*`. Pass scrubbed
  projections, never raw account objects or other PII.
- Trusted Types and DOMPurify guard HTML sinks (`trustedtypes.ts`). Do not use
  `dangerouslySetInnerHTML` or assign HTML strings without them.

## Styles

- Author SCSS under `ClientApp/src/styles/**`. New files use `@use` and
  `@forward` (ENG-016); division uses `math.div()` with `@use 'sass:math'` first
  (ENG-016b).
- Bootstrap 5 is imported only through `styles/_bootstrap-import.scss`
  (ENG-016a). Do not add another Bootstrap `@import`.
- Keep `silenceDeprecations: ['import']` in `vite.config.mts` and
  `.storybook/main.ts`, and `quietDeps: true`.
- Fix style problems in the authored SCSS, not in compiled CSS output.

## UI components and Storybook

- Reuse before creating. Check `components/Inputs/`, `components/forms/`,
  `components/AriaComponents/` and the existing stories first, using the
  `component-docs` skill.
- Route and provider stories use the global data-router decorator in
  `.storybook/preview.tsx`. Do not add story-local `MemoryRouter` wrappers, and
  keep `withPortalProviders` (`storybook/storybookHarness.tsx`) router-agnostic.
- Use `findBy...` or `waitFor` for settled UI; never suppress `act(...)`
  warnings. Use `#storybook-root` scoping, and `body` for portal content such as
  modals.
- Never guess a design-system prop. Confirm it in the docs or an example story,
  or ask.

## Edit boundaries

Edit `ClientApp/src/**/*.ts`, `ClientApp/src/**/*.tsx` and
`ClientApp/src/styles/**/*.scss`. Do not edit the NSwag client
(`ClientApp/src/api/web-api-client.ts`); regenerate it instead.

## Known gaps to respect

- No interaction-required fallback exists for failed silent token acquisition;
  do not assume one.
- Unreferenced React Aria scaffold components sit inside the coverage
  denominator. Do not "fix" coverage by excluding files.
- Existing code may predate these rules. Match the surrounding pattern for
  unrelated edits and apply the rules to new or materially changed code.
