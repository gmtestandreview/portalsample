# Architecture

## 1) Architectural Style

The portal is a browser-side React application using React Router Framework Mode
in SPA mode (`ssr: false`). Routes are grouped under public, authenticated, and
authenticated headerless layouts. The separate API service implementation is not
part of this workspace.

## 2) System Flow

```text
index.html
  → ClientApp/src/entry.client.tsx
      → await MSAL public client creation
      → create Trusted Types policy
      → hydrateRoot(StrictMode > ErrorBoundary > MsalProvider
          > AccountProvider > HydratedRouter)
  → ClientApp/src/root.tsx document shell and route outlet
  → ClientApp/src/routes.ts route/layout selection
  → public or authenticated framework layout
  → route workflow and shared components/forms
  → NSwag client in ClientApp/src/api/web-api-client.ts
  → external REST API
```

The root shell loads `/env.js` before React Router scripts. Generated API
clients default to an empty base URL and call relative `/api/...` paths, so
browser requests use the portal's origin. Keep that same-origin client contract
and have deployment-owned routing forward `/api` to the backend. The routing
configuration and backend implementation are outside this workspace; the backend
runtime must be identified from its service repository and deployment records.

## 3) Layer/Module Responsibilities

| Layer                               | Responsibility                                                        | Evidence                                                     |
| ----------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------ |
| `routes/`                           | Feature pages, route loaders/actions and workflow orchestration       | `ClientApp/src/routes.ts`, `ClientApp/src/routes/`           |
| `frameworkRoutes/`                  | Public/authenticated layouts and error routes                         | `ClientApp/src/frameworkRoutes/`                             |
| `authentication/`                   | MSAL setup, account state, token request, and protected-content guard | `ClientApp/src/authentication/`                              |
| `components/`                       | Reusable UI and form/wizard behavior                                  | `ClientApp/src/components/`                                  |
| `api/`                              | Generated request/response clients and bearer-header support          | `ClientApp/src/api/web-api-client.ts`                        |
| `validationSchemas/`                | Yup validation schemas and extensions                                 | `ClientApp/src/validationSchemas/`                           |
| `storage/`                          | Browser-storage wrappers                                              | `ClientApp/src/storage/`                                     |
| `instrumentation/` and `analytics/` | Error/telemetry logging and page analytics                            | `ClientApp/src/instrumentation/`, `ClientApp/src/analytics/` |

## 4) Reused Patterns

- Route composition uses `layout()`, `route()`, and `index()` in
  `ClientApp/src/routes.ts`.
- Protected pages pass through `AuthenticatedElement`; layouts select whether
  portal chrome is shown (`frameworkRoutes/authenticatedLayout.tsx` and
  `authenticatedHeaderlessLayout.tsx`).
- Multi-step workflows reuse `WizardForm` and React Hook Form wrappers under
  `ClientApp/src/components/forms/`.
- Forms use Yup schemas under `ClientApp/src/validationSchemas/` and route-local
  `validation.ts` files.
- Runtime configuration is read through `ClientApp/src/env.ts` rather than
  directly from browser code.

## 5) Known Architectural Risks

- Retired `docs/CODEMAPS/` pages and the repository policy describe the removed
  `App.tsx` / `index.tsx` router setup and React Router v7. Current
  package/config/source show React Router `8.5.3`, Framework Mode, and
  `routes.ts`; the policy discrepancy remains for owner resolution.
- The client has no API-origin setting in `EnvType` and uses relative `/api`
  paths. `VITE_API_BASE_URL` appears in CI workflow environments but is not
  consumed by application code. Treat deployment routing as the source of truth
  for the API target; this workspace does not identify the backend runtime.

## 6) Evidence

- `react-router.config.ts`
- `package.json`
- `ClientApp/src/entry.client.tsx`
- `ClientApp/src/root.tsx`
- `ClientApp/src/routes.ts`
- `ClientApp/src/authentication/AuthenticatedElement.tsx`
- `ClientApp/src/frameworkRoutes/authenticatedLayout.tsx`
- `ClientApp/src/frameworkRoutes/authenticatedHeaderlessLayout.tsx`
- `ClientApp/src/api/web-api-client.ts`
- `.github/workflows/pr.yml`, `.github/workflows/release.yml`
- Historical baseline: `docs/CODEMAPS/architecture.md`,
  `docs/CODEMAPS/backend.md`, `docs/CODEMAPS/frontend.md`

## Further reading

For detailed architecture contracts and examples, see
[`../ARCHITECTURE.md`](../ARCHITECTURE.md).
