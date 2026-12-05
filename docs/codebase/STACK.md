# Technology Stack

## 1) Runtime Summary

- This workspace contains the NMI customer portal browser application. The
  client source is under `ClientApp/src/`; a separate backend implementation is
  not present in the inspected application tree.
- Runtime: Node.js `>=24.21.0`; package manager: npm `11.19.1`; package is ESM.
- UI: React `19.3.1` and React Router `8.5.3` Framework Mode with SPA mode
  (`ssr: false`). Build tooling uses Vite `8.4.1`.
- Language: TypeScript `6.0.3`; styles use SCSS and Bootstrap `5.3.9`.
- The portal calls a generated REST client using relative `/api/...` paths by
  default. Keep API routing same-origin at the client and route `/api` through
  deployment-owned configuration. The backend runtime is not verifiable here;
  identify it from the backend service repository and deployment records. The
  retired CODEMAPS .NET claim remains unverified.

## 2) Production Frameworks and Dependencies

| Dependency                                 | Role                                          | Evidence                                                                            |
| ------------------------------------------ | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| `react`, `react-dom`                       | Browser UI                                    | `package.json`                                                                      |
| `react-router`, `@react-router/node`       | React Router Framework Mode and route runtime | `package.json`, `react-router.config.ts`                                            |
| `@azure/msal-browser`, `@azure/msal-react` | Azure AD B2C authentication                   | `package.json`, `ClientApp/src/authentication/authConfig.ts`                        |
| `react-hook-form`, `yup`                   | Form state and validation                     | `package.json`, `ClientApp/src/validationSchemas/`                                  |
| `bootstrap`, `react-aria-components`       | Styling and accessible UI components          | `package.json`, `ClientApp/src/styles/`, `ClientApp/src/components/AriaComponents/` |
| `dompurify`                                | Trusted Types policy sanitization             | `package.json`, `ClientApp/src/trustedtypes.ts`                                     |
| Application Insights and `react-ga4`       | Telemetry and analytics integrations          | `package.json`, `ClientApp/src/instrumentation/`, `ClientApp/src/analytics/`        |
| NSwag-generated client                     | Typed calls to the external REST API          | `ClientApp/src/api/web-api-client.ts`                                               |

## 3) Development Toolchain

- Vite `8.4.1`, TypeScript `6.0.3`, ESLint `10.16.0`, and Oxfmt `0.81.0`.
- Vitest `5.1.2`, React Testing Library, and Storybook `11.0.1` with the Vitest
  addon.
- Playwright `1.65.2` with Playwright-BDD `9.2.1` for browser scenarios.
- Sass `1.108.2` compiles SCSS. Python `3.14` is used for repository tooling; it
  is not the portal runtime.

## 4) Key Commands

Commands are declared in the root `package.json`:

| Command                                               | Purpose                                                                                                       |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                                         | Run the React Router development server                                                                       |
| `npm run build`                                       | Build the application and redirect bundle                                                                     |
| `npm run type-check`                                  | Generate React Router types and run TypeScript                                                                |
| `npm run lint`                                        | ESLint, formatting, MDX/rule checks, type-check, and JSON validation                                          |
| `npm run test:unit`                                   | Unit tests                                                                                                    |
| `npm run test:storybook`                              | Storybook interaction tests                                                                                   |
| `npm run test:quality:regression`                     | Quality regression suite                                                                                      |
| `npm run test:e2e:app` / `npm run test:e2e:storybook` | App and Storybook Playwright-BDD suites                                                                       |
| `npm run test:api-contract`                           | API contract tests                                                                                            |
| `npm run test:all`                                    | Composite check, unit coverage, Storybook, build, Vite verification, regression, E2E, and API contract checks |

## 5) Environment and Config

`ClientApp/src/env.ts` resolves runtime values first and build-time
`import.meta.env` values second. `ClientApp/src/root.tsx` loads `/env.js` before
React Router scripts. The source declares these configuration names; values are
intentionally omitted:

`VITE_B2C_CLIENTID`, `VITE_B2C_AUTHORITY`, `VITE_B2C_KNOWN_AUTHORITIES`,
`VITE_B2C_POST_LOGOUT_REDIRECT_URL`, `VITE_B2C_READ_SCOPE`,
`VITE_B2C_USER_IMPERSONATION_SCOPE`, `VITE_B2C_REDIRECT_URL`,
`VITE_EXTERNAL_REDIRECT_URL`, `VITE_APPINSIGHTS_INSTRUMENTATIONKEY`,
`VITE_APPINSIGHTS_CONN_STRING`, `VITE_GA_TRACKINGID`, and `VITE_ENVIRONMENT`.

`VITE_APPINSIGHTS_INSTRUMENTATIONKEY` and `VITE_GA_TRACKINGID` are explicitly
optional in development. Other requiredness follows `requiredVars` and
`getMissingRequiredVars` in `env.ts`. No `.env.example` or `.env.template` was
found by the scan. The retired CODEMAPS `VITE_API_URL` claim is not declared in
`EnvType`. CI workflows define `VITE_API_BASE_URL`, but application code does
not consume it. The deployed `/api` route is owned by deployment configuration,
which is outside this workspace.

## 6) Evidence

- `README.md`
- `AGENTS.md`
- `package.json`
- `react-router.config.ts`
- `tsconfig.json`
- `ClientApp/src/env.ts`
- `ClientApp/src/root.tsx`
- `ClientApp/src/api/web-api-client.ts`
- `.github/workflows/pr.yml`, `.github/workflows/release.yml`
- `ClientApp/src/authentication/authConfig.ts`
