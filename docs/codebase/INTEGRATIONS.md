# External Integrations

## 1) Integration Inventory

| Service              | Integration point                                                          | Purpose / evidence                                                     |
| -------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Azure AD B2C         | MSAL packages and `ClientApp/src/authentication/`                          | Sign-in and token acquisition; config reads named values from `env.ts` |
| NMI REST API         | NSwag-generated `ClientApp/src/api/web-api-client.ts`                      | Portal data operations; backend source is outside this workspace       |
| Application Insights | `ClientApp/src/instrumentation/AppInsightsService.ts`                      | Client telemetry and React integration                                 |
| Google Analytics     | `ClientApp/src/analytics/GoogleAnalyticsTracker.tsx`, `GoogleAnalytics.ts` | Page/event analytics                                                   |

The retired CODEMAPS pages are historical baselines. Their claims of a .NET
backend and `VITE_API_URL` are not verified here. Generated clients default to
an empty base URL and call relative `/api/...` paths, so the browser targets the
portal's origin. Keep that same-origin contract and configure the deployment
ingress, gateway, or proxy to forward `/api` to the service. The deployment
routing config and backend source are outside this workspace; use the backend
service repository and its deployed manifest to establish the runtime.

## 2) Data Stores

- The client has no database driver or ORM declared in root `package.json`.
- The API client communicates with the external REST service.
- Browser storage utilities exist in `ClientApp/src/storage/`, including session
  and local storage wrappers. `web-api-client.ts` also reads the
  `targetOrganisation` session-storage key.
- Deployment-owned routing defines where the portal origin forwards `/api`; no
  such configuration is present in this workspace. Production use of each
  storage wrapper also remains `[TODO]`.

## 3) Secrets and Credentials Handling

- Runtime configuration is resolved in `ClientApp/src/env.ts`; configuration is
  sourced from runtime globals and `import.meta.env`.
- Auth and telemetry variable names are listed in `STACK.md`; values are not
  included here.
- MSAL logging disables PII logging in
  `ClientApp/src/authentication/authConfig.ts`.
- Do not place secrets in browser runtime configuration; the configuration is
  delivered to client code. No configuration values are reproduced here.

## 4) Reliability and Failure Behavior

- `AuthenticatedElement` and the framework error routes define authentication
  and route-level failure boundaries.
- Generated API methods return promises; API transport retry/backoff behavior is
  not established in the inspected client sources: `[TODO]`.
- Telemetry initialization is skipped when its connection string is absent or
  the documented development sentinel is used (`AppInsightsService.ts`).
- No database connection or message-queue integration is present in the client
  manifest; external backend behavior is outside this workspace.

## 5) Observability for Integrations

- Application Insights is initialized through
  `ClientApp/src/instrumentation/AppInsightsService.ts` and the React plugin.
- `ClientApp/src/instrumentation/AppLogger.ts` provides structured application
  logging.
- Google Analytics is implemented in `ClientApp/src/analytics/`.
- Production telemetry values are environment-specific and are intentionally not
  copied into this document.

## 6) Evidence

- `package.json`
- `ClientApp/src/env.ts`
- `ClientApp/src/authentication/authConfig.ts`
- `ClientApp/src/authentication/AccountProvider.tsx`
- `ClientApp/src/api/web-api-client.ts`
- `.github/workflows/pr.yml`, `.github/workflows/release.yml` (CI variables
  only; `VITE_API_BASE_URL` is not consumed by application code)
- `ClientApp/src/storage/sessionStorageCache.ts`
- `ClientApp/src/storage/localStorageCache.ts`
- `ClientApp/src/storage/targetOrganisation.ts`
- `ClientApp/src/instrumentation/AppInsightsService.ts`
- `ClientApp/src/instrumentation/AppLogger.ts`
- `ClientApp/src/analytics/GoogleAnalyticsTracker.tsx`
- `ClientApp/src/analytics/GoogleAnalytics.ts`
- Historical baseline: `docs/CODEMAPS/backend.md`, `docs/CODEMAPS/data.md`
