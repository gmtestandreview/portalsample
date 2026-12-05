# Verification

Read this before selecting validation for a change and before reporting
completion (AGENTS.md, ENG-015). Use the root `npm` scripts; do not invent
commands, install tools just to report a pass, or lower any threshold. Testing
stack detail is in [TESTING.md](../TESTING.md); refactor evidence rules are in
[testing-and-verification.md](../../.claude/skills/refactor-plan/references/testing-and-verification.md).

## Principles

- Establish a baseline before editing: run the checks that will gate the change
  and record pre-existing failures. A baseline failure is evidence, not a
  waiver.
- Run the smallest sufficient check while iterating, then the full applicable
  set before declaring a change ready.
- Read the output. An exit code without the result, or a command that was not
  run, is not evidence. Say `NOT RUN` rather than imply a pass.
- Never weaken assertions, thresholds, lint rules or exclusions to pass a check.
- Inspect the final diff (`git diff`, `git status`) for changes that cannot be
  explained by the task.

## Environment

- Node `>=24.21.0` (`engines`, `devEngines.onFail: error`). On Windows, check
  `Get-Command node -All`, since version-manager shims can shadow the installed
  Node.
- `postinstall` runs `scripts/apply-local-patches.mjs`; do not edit patched
  `node_modules` by hand.
- On Windows, start Vitest from a shell whose working directory uses an
  upper-case drive letter (`C:\...`, or `cd` in via `/c/...` from Git Bash). A
  lower-case `c:\` cwd makes every suite fail with `reading 'config'`.
- The Vitest scripts already set `--max-old-space-size=8192` and the config
  loader. Run them through `npm run`; if invoking Vitest directly, copy the full
  flags from `package.json`.
- Storybook tests and Storybook-backed BDD need Chromium
  (`playwright install chromium`).

## Choose checks by change

| Change                                         | Minimum before ready                                                                                                                                                                                                                    |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript or TSX source                       | `npm run type-check`, `npm run lint:eslint`, targeted unit tests, then `npm run test:unit`                                                                                                                                              |
| Component, story or visible UI                 | Above, plus `npm run test:storybook` (or the Storybook test CLI for changed files) and an accessibility check                                                                                                                           |
| Yup schema or validation                       | Targeted validation tests, type-check, lint (the unit gate is 100%)                                                                                                                                                                     |
| SCSS                                           | `npm run lint`, `npm run build`, and a visual check in Storybook                                                                                                                                                                        |
| Route, auth or layout change                   | Unit and Storybook tests, `tests/e2e/route-coverage.ts` updated, `npm run test:e2e:app`, route security review                                                                                                                          |
| Env, build or Vite config                      | `npm run build`, `npm run verify:vite`                                                                                                                                                                                                  |
| Markdown, MDX or docs                          | `npm run format:docs:check`, `npm run lint:mdx`, `npm run lint:rules`                                                                                                                                                                   |
| JSON or data files                             | `npm run validate:json`                                                                                                                                                                                                                 |
| Python under `scripts/`, hooks, `tests/hooks/` | `python3 -m compileall -q scripts templates tests/hooks`, `python3 tests/hooks/test_pre_tool_use.py`, `python3 tests/hooks/test_watcher_pid.py`; Ruff and Pyright per `ruff.toml` and `pyrightconfig.json`; stay Python 3.14 compatible |
| Date logic                                     | Focused date suite under `TZ=Australia/Sydney`, as in `quality-node24`                                                                                                                                                                  |
| `package.json` scripts                         | `npm run test:script-contract` (also run by the pre-commit hook)                                                                                                                                                                        |
| Workflows, `engines`, `packageManager`         | `managing-github-actions` skill and `tests/unit/config/workflowPolicy.test.ts`                                                                                                                                                          |
| Dependencies or overrides                      | `tests/unit/config/dependencySecurity.test.ts`; keep exact versions in the lint, Vitest and Storybook cohorts                                                                                                                           |

## Command reference

| Command                                             | Purpose                                                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `npm run type-check`                                | React Router typegen, then `tsc --noEmit`                                                   |
| `npm run lint`                                      | ESLint, Oxfmt check, MDX lint, rule citations, type-check and JSON validation               |
| `npm run lint:eslint`                               | ESLint only, for fast iteration                                                             |
| `npm run format:check` / `npm run format`           | Oxfmt check or write                                                                        |
| `npm run lint:rules`                                | Verify business-rule citations                                                              |
| `npm run validate:json`                             | Validate JSON data files                                                                    |
| `npm run test:unit` / `test:unit:coverage`          | Vitest unit project (jsdom); thresholds are 100% for statements, branches, functions, lines |
| `npm run test:storybook`                            | Story `play()` tests in Chromium (Vitest Browser Mode)                                      |
| `npm run test:quality:regression`                   | `BUG-*` regression checks; not part of the root Vitest config                               |
| `npm run test:ci`                                   | Type-check plus CI unit, Storybook and quality partitions                                   |
| `npm run build`                                     | React Router build and redirect bundle                                                      |
| `npm run verify:vite`                               | Build and runtime verification of the Vite output                                           |
| `npm run build-storybook` / `storybook:verify:docs` | Storybook build and documentation verification                                              |
| `npm run test:e2e:app` / `test:e2e:storybook`       | Playwright BDD (`bddgen` runs first)                                                        |
| `npm run test:api-contract`                         | API contract tests                                                                          |
| `npm run migration-check`                           | Type-check, full Vitest run and Storybook build                                             |
| `npm run test:all` / `test:all:quick`               | Full or quick aggregate gates                                                               |

Target one file or test with arguments after `--`, for example
`npm run test:unit -- tests/unit/utils/dateOnly.test.ts`. Use
`vitest.unit.config.ts` for unit tests and `vitest.storybook.config.ts` for
story tests.

## Tests

- New behaviour: write a failing test first (RED), implement (GREEN), then
  refactor. For behaviour-preserving refactors, add characterisation tests
  before editing.
- Tests must be deterministic: isolate fixtures, mocks, storage and timers;
  restore them; await settled UI with `findBy...` or `waitFor`. No new unhandled
  rejections or console errors. Never suppress `act(...)` warnings.
- After changing Gherkin features or step definitions, run `npx bddgen` (the e2e
  scripts already do) before Playwright.
- BDD failures: open the HTML report under `reports/playwright/app` or
  `reports/playwright/storybook` and use its AI-fix attachment.

## CI mapping

`.github/workflows/pr.yml` runs these jobs, with path-based change detection:

| Job                               | Runs                                                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `quality-node24`                  | Oxfmt, type-check, lint, MDX, rule citations, quality tests, build, Storybook docs, Python tooling, Sydney date suite |
| `vitest-unit`, `vitest-storybook` | Vitest partitions                                                                                                     |
| `e2e-node24`                      | Playwright BDD partitions                                                                                             |
| `lower-bound-node24`              | Install on the exact Node floor with `npm ci --strict-peer-deps`                                                      |
| `webapp-testing-python-*`         | `with_server.py` unit tests                                                                                           |

Local green does not guarantee CI green; state which CI jobs were not
reproduced.

## Static analysis

When the change touches code, include the applicable scanners that are actually
configured: ESLint (including SonarJS), jscpd for duplication (`.jscpd.json`,
see the `dry-refactoring` skill), SonarQube (`sonar-project.properties`),
markdownlint and remark, and Ruff and Pyright for Python. If a scanner is
unavailable (for example the SonarQube MCP server or CLI cannot connect), report
it as `NOT RUN` with the reason. Do not substitute a different tool and call it
equivalent.

## Completion report

State, in this order:

1. Changed files and the ENG rule IDs they relate to.
2. Upstream and downstream risks, with unknown boundaries named.
3. Each command run, its exit code and the actual result (counts, failures).
4. Pre-existing failures, separated from failures you introduced.
5. Checks not run, and why.
6. Remaining approvals needed.

Use exactly one status:

| Status               | Meaning                                                                      |
| -------------------- | ---------------------------------------------------------------------------- |
| `COMPLETE` / `READY` | All applicable mandatory gates and approvals passed.                         |
| `PARTIAL`            | Some gates passed; others failed, were not run, or await approval.           |
| `BLOCKED`            | Required guidance, source, tooling or approval is unavailable.               |
| `UNRECONCILED`       | Evidence conflicts (for example docs versus code, or two tools disagreeing). |

Before reporting done, remove logs, traces and debug dumps this task generated.
Check `git status` first and never delete pre-existing or tracked files.
