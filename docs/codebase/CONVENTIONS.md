# Coding Conventions

## 1) Naming Rules

- React components and route layouts use PascalCase identifiers; helper
  functions and route folders generally use camelCase, as seen in
  `ClientApp/src/frameworkRoutes/` and `ClientApp/src/routes/`.
- Form input wrappers use the `Rhf*` prefix, e.g. files under
  `ClientApp/src/components/Inputs/`.
- Feature-specific types and schemas are placed beside their route/feature;
  generated API types remain in `ClientApp/src/api/web-api-client.ts`.

## 2) Formatting and Linting

- ESLint uses the flat config `eslint.config.mjs`.
- Oxfmt is the configured formatter (`format` and `format:check` scripts).
- TypeScript is configured with `strict`, `noUncheckedIndexedAccess`,
  `exactOptionalPropertyTypes`, and additional no-unused/no-implicit-return
  checks in `tsconfig.json`.
- SCSS source is under `ClientApp/src/styles/`; authored files use the
  repository's Sass module conventions documented in `AGENTS.md`.

## 3) Import and Module Conventions

- The package uses ESM (`package.json` sets `type: module`).
- TypeScript path alias `@/*` resolves to `ClientApp/src/*` (`tsconfig.json`).
- Generated API code is isolated in `ClientApp/src/api/web-api-client.ts` and
  marked auto-generated; changes belong in its authoritative generator/source.
- Yup custom string methods are initialized by importing their extension module;
  see `ClientApp/src/validationSchemas/` and
  `.github/instructions/yup-extension-guard.instructions.md`.

## 4) Error and Logging Conventions

- Route-level failures are handled by error components in
  `ClientApp/src/frameworkRoutes/errors/` and shared error-boundary components.
- Application telemetry/logging is exposed through
  `ClientApp/src/instrumentation/AppLogger.ts` and `AppInsightsService.ts`.
- `authConfig.ts` suppresses MSAL log messages marked as containing PII and sets
  `piiLoggingEnabled: false`.
- A complete error taxonomy across all API consumers was not established:
  `[TODO]`.

## 5) Testing Conventions

- Unit tests use Vitest with jsdom and isolated test files; shared setup is in
  `vitest.setup.ts`.
- Story `play()` tests run in the Storybook Vitest browser project.
- App and Storybook browser scenarios use Playwright-BDD feature/step files.
- Tests are organized under `tests/unit/`, `tests/e2e/`, and
  `tests/api-contract/`; quality regressions live in `quality/`.

## 6) Evidence

- `eslint.config.mjs`
- `package.json`
- `tsconfig.json`
- `ClientApp/src/components/Inputs/`
- `ClientApp/src/validationSchemas/`
- `ClientApp/src/instrumentation/AppLogger.ts`
- `ClientApp/src/instrumentation/AppInsightsService.ts`
- `ClientApp/src/frameworkRoutes/errors/`
- `vitest.setup.ts`
- `vitest.unit.config.ts`
- `vitest.storybook.config.ts`
- `playwright.config.ts`
- `playwright.storybook.config.ts`

## Further reading

For detailed coding, form, and Storybook conventions, see
[`../CONVENTIONS.md`](../CONVENTIONS.md).
