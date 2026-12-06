# Testing Patterns

## 1) Test Stack and Commands

| Command                           | Scope                                                                |
| --------------------------------- | -------------------------------------------------------------------- |
| `npm run test:unit`               | Vitest/jsdom unit suite                                              |
| `npm run test:unit:coverage`      | Unit suite with V8 coverage                                          |
| `npm run test:storybook`          | Storybook/Vitest interaction tests in browser mode                   |
| `npm run test:quality:regression` | Dedicated quality regression suite                                   |
| `npm run test:e2e:app`            | App Playwright-BDD scenarios                                         |
| `npm run test:e2e:storybook`      | Storybook Playwright-BDD scenarios                                   |
| `npm run test:api-contract`       | API contract suite                                                   |
| `npm run test:all`                | Composite check, tests, build, regression, E2E, and API contract run |

The exact command definitions are in `package.json`.

## 2) Test Layout

- `tests/unit/**/*.test.{ts,tsx}` — unit tests.
- `ClientApp/src/**/*.stories.tsx` — Storybook stories, including `play()`
  tests.
- `tests/e2e/features/` and `tests/e2e/steps/` — Playwright-BDD scenarios.
- `tests/e2e/route-coverage.ts` — route-to-scenario coverage register.
- `docs/requirements/` — approved product requirements and their linked Gherkin
  acceptance criteria; see the
  [requirements and Gherkin policy](../requirements/README.md).
- `tests/api-contract/` — API contract tests.
- `quality/` — separate quality regression project using
  `quality/vitest.regression.config.ts`.

## 3) Test Scope Matrix

| Layer                 | Framework / environment         | Configuration                                               |
| --------------------- | ------------------------------- | ----------------------------------------------------------- |
| Unit                  | Vitest, jsdom                   | `vitest.unit.config.ts`                                     |
| Story interaction     | Vitest browser mode / Storybook | `vitest.storybook.config.ts`, `.storybook/main.ts`          |
| Quality regression    | Vitest                          | `quality/vitest.regression.config.ts`                       |
| App browser E2E       | Playwright-BDD, Chromium        | `playwright.config.ts`                                      |
| Storybook browser E2E | Playwright-BDD                  | `playwright.storybook.config.ts`                            |
| API contract          | Project script and tests        | `tests/api-contract/`, `scripts/run-api-contract-tests.mjs` |

## 4) Mocking and Isolation Strategy

- Unit tests run in jsdom with file isolation enabled in
  `vitest.unit.config.ts`.
- `vitest.setup.ts` installs shared testing-library matchers, environment
  fixtures, and deterministic browser API shims.
- `msw` and `msw-storybook-addon` are dependencies; the exact mock strategy
  varies by suite and is `[TODO]` for a full test inventory.
- Storybook uses `@storybook/addon-vitest`; Playwright-BDD runs the app and
  Storybook as separate projects.

## 5) Coverage and Quality Signals

- Unit coverage thresholds are 100% for statements, branches, functions, and
  lines in `vitest.unit.config.ts`.
- The quality regression project is explicitly included in `test:all` and
  `test:ci` through the scripts in `package.json`.
- Storybook uses `@storybook/addon-a11y` and interaction tests.
- `npm run lint` includes ESLint, format checking, MDX and rule-citation checks,
  type-checking, and JSON validation.
- This document records configured checks, not a claim that the suites were run.

## 6) Evidence

- `package.json`
- `vitest.unit.config.ts`
- `vitest.storybook.config.ts`
- `vitest.setup.ts`
- `.storybook/main.ts`
- `playwright.config.ts`
- `playwright.storybook.config.ts`
- `quality/vitest.regression.config.ts`
- `tests/e2e/route-coverage.ts`
- `tests/api-contract/`
- `scripts/run-api-contract-tests.mjs`

## Further reading

For detailed testing strategy and suite history, see
[`../TESTING.md`](../TESTING.md).
