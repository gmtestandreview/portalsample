---
name: vitest
description: >-
  Use when creating, modifying, diagnosing, reviewing, configuring, migrating,
  or validating Vitest unit tests, mocks, fixtures, assertions, coverage, or
  Vitest-powered Storybook play-function tests in the nmi-portal project.
  Includes vitest.config.ts, vitest.unit.config.ts, vitest.storybook.config.ts,
  @storybook/addon-vitest, Vitest Browser Mode, and Vitest 5 migration. Applies
  this repository's testing contracts and coverage policy. Do not activate for
  standalone Playwright Test E2E/BDD/API-contract, Storybook BDD alone,
  Jest-only, Node node:test, or framework-agnostic testing requests unless
  Vitest compatibility, migration, or ownership is established.
license: MIT
metadata:
  author: Greg Mico
  version: '2026.11.06'
  governance-source: merged from vitest + vitest-skill-validated (2026-11-06)
  api-reference: vitest-api-snapshot skill (separate; see Reference routing)
---

# Vitest — project testing governance

## Purpose

Apply **this repository's Vitest contracts**, not merely generic Vitest syntax.
Vitest 5.1.1 owns unit tests and Storybook play-function tests; separate
Playwright Test configurations own app E2E, API-contract, and Storybook BDD. Do
not interchange their runners, setup, commands, assertions, or coverage
policies. Generic Vitest expertise cannot decide which project runner owns a
test, which coverage exclusions are intentional, or which Storybook integration
exceptions must survive a change.

Raw Vitest 5 API syntax (the upstream reference cookbook) lives in the separate
**`vitest-api-snapshot`** skill. This skill governs project policy; it does not
restate the API. See the "Reference routing" section below.

## Objective and finished state

For each activated request, deliver the smallest correct test, diagnosis,
configuration change, or review that satisfies the requested behavior **and**
remains Vitest 5.1.1-compatible and consistent with the relevant project test
lane. A completed change is **behaviorally correct, minimal, version-compatible,
and project-consistent**, not merely a followed workflow. Following a workflow
without a correct outcome is not success.

**Acceptance criteria (apply as relevant):**

- Correct suite/runner/lane selected; no Vitest Browser Mode vs standalone
  Playwright conflation, and no migration of tests across owners without
  authorization.
- Requested behavior covered by meaningful assertions or a supported
  explanation; no unrelated changes and no **unapproved** weakening of coverage,
  exclusions, safety, timeouts, worker limits, or CI policy.
- Proposed APIs/configuration supported by the installed version (5.1.1 in the
  supplied project); no deprecated/removed API examples.
- Newly authored or edited tests are clean under the strict test lint profile
  (see the "Lint-compliant test authoring" section below), not merely green at
  runtime.
- Run the narrowest feasible relevant check, then broader checks if warranted.
  Report exact commands and outcomes, or state **not run** and why. An
  unexecuted example or static inspection is not a passing test.
- Expose missing files, uncertain post-snapshot APIs, unverified behavior, and
  any remaining acceptance criterion as **Needs Human Review (NHR)** rather than
  claiming success. A successful local unit run alone does not establish
  Storybook or Playwright E2E success.

## Operating mode: offline snapshot vs online repository

This skill began as an offline source-map capture and will transition to an
online application. Before judging evidence availability, determine the mode:

- **Online-repo mode** — the live repository, `node_modules`, and lockfile are
  reachable. **Read live files first**, verify installed versions against actual
  `package.json`/typings, and run the narrowest real checks. Downgrade a
  would-be `NHR` to an actual check whenever the file or command is genuinely
  available. Treat the snapshot references below as historical context; report
  drift from live files.
- **Offline-snapshot mode** — only uploaded snapshots are present. Uploaded
  snapshots may omit repository files; mark missing files **unavailable**, never
  infer their contents, and record unverifiable outcomes as `NHR`. A manifest is
  not proof of installed/resolved versions.

Do not claim `NHR` for a file or command that is actually reachable in
online-repo mode; do not fabricate contents or results in offline mode.

## Decide ownership first

1. **Unit test / jsdom / `tests/unit` / mocks:** `vitest.unit.config.ts`; read
   [project-nmi-portal.md](references/project-nmi-portal.md), then only the
   relevant API topic in the `vitest-api-snapshot` skill.
2. **Storybook stories' `play()` functions / `@storybook/addon-vitest` / Vitest
   Browser Mode:** `vitest.storybook.config.ts`, `.storybook` integration; read
   [storybook-browser.md](references/storybook-browser.md).
3. **Supplied Storybook-oriented Vitest contract suites:** read
   [supplied-test-contracts.md](references/supplied-test-contracts.md) for the
   seven case-specific GREEN/RED/AMBER boundaries; do not infer the runner from
   the subject being tested.
4. **App E2E, Storybook BDD/MCP E2E, or API-contract tests using
   `@playwright/test`:** Playwright-owned; do **not** apply this skill as the
   runner. If a request spans both, separate validation and ownership
   explicitly. Shared `expect`/`describe` syntax or the word _Playwright_ alone
   is not sufficient to activate or to exclude.
5. **Configuration, coverage, or uncertain Vitest 5 API:** read
   [vitest-5-compatibility.md](references/vitest-5-compatibility.md), then
   consult the exact installed version/types and official documentation when
   accessible. Do not invent undocumented flags or signatures. A newer web page
   is **not** proof a feature exists in the installed version.

**If ambiguous:** determine ownership from supplied imports, config/script, or
explicit user context before using Vitest-specific guidance; do not infer Vitest
solely from matcher names. A Playwright **provider inside Vitest Browser Mode**
does not make the test a standalone Playwright E2E suite.

## Required execution boundaries

- Inspect the target code, existing tests, applicable config, `package.json`
  scripts, and any local exception before suggesting a change.
- Preserve the `watch: false` default, direct leaf configs and explicit watch
  commands, unit `jsdom`/`forks`/`maxWorkers: 2` settings, the Storybook
  Chromium provider, and configured coverage inclusion/exclusion/thresholds.
- Do not weaken the unit 100% threshold, overwrite excluded paths, drop
  `reportOnFailure`, merge coverage domains, or remove the Storybook addon
  compatibility bridge without verified upstream compatibility and explicit
  change scope.
- Treat `vitest.storybook.runtime.ts` as an **observed project compatibility
  workaround**, not a general recommendation or evidence the upstream package is
  fixed. Confirm against installed dependency behavior before removing it.
- Do not carry forward Vitest-4/earlier snippets such as `coverage.all`,
  `browser: { provider: 'playwright', name: 'chromium' }`, or
  `poolOptions.threads`. Avoid deprecated/removed imports and CLI options; check
  Vitest 5 docs and installed types for any ambiguous API.
- Keep deterministic tests focused on behavior; use real browser assertions for
  Browser Mode when DOM/browser fidelity matters. Preserve setup mocks for the
  appropriate lane; never silently transplant unit jsdom shims into Chromium.
- If a check fails, distinguish pre-existing failure from regression only with
  comparative evidence. Do not mask failures with retries, snapshots, relaxed
  thresholds, `.only`, `allowOnly`, or unsupported API changes. Do not treat
  historical T1-exemption comments as authorization to ignore current failures.
- Narrow validation first: changed test/config, then its lane's script; expand
  to coverage or related suites as justified. Distinguish static review, actual
  CLI output, and project CI evidence. Never claim tests, coverage, or a browser
  run passed without execution evidence.
- **Vitest does not type-check.** `vitest run` transpiles via esbuild and strips
  types, so a green run does **not** imply `tsc --noEmit` passes — a suite can
  pass at runtime while `npm run type-check` reports errors in the same test
  files. Treat type-check as an **independent required gate**: the unit lane's
  definition-of-done is tests green **and** `npm run type-check` green
  (`test:ci` runs both, type-check first). When adding or editing tests, keep
  them compiling under the repo's strict config; see the strict-TS
  test-authoring note in
  [project-nmi-portal.md](references/project-nmi-portal.md).

## Lint-compliant test authoring

Test files are linted with `vitest.configs.all` (every `@vitest/eslint-plugin`
rule) plus the `nmi/*` overrides in `eslint.config.mjs`;
`eslint-vitest-effective.json` is the resolved snapshot. The rules report as
warnings, but `lint:diagnostics:check` uses `--fail-on-warnings`, so treat each
as an error. If the snapshot and `eslint.config.mjs` disagree, the config wins.
Write tests to these rules up front instead of fixing them afterwards.

### Structure rules

- Import `describe`, `it`/`test`, `expect`, and `vi` explicitly from `'vitest'`
  (`prefer-importing-vitest-globals`); never from `node:test`.
- Put every test inside a top-level `describe` (`require-top-level-describe`),
  nested at most 5 deep. Use a function/class reference as the title when the
  subject is one (`prefer-describe-function-title`), otherwise a string.
- Use one of `it`/`test` consistently, name files `*.test.ts(x)`, and start
  titles with a lowercase, non-empty, unique string (`prefer-lowercase-title`,
  `valid-title`, `no-identical-title`).
- No `.only`, `.skip`, `xit`/`xtest`, or commented-out tests; mark pending work
  with `it.todo` (`prefer-todo`).
- No lifecycle hooks (`no-hooks`): build state with factory/helper functions
  called inside each test. Only the three files in the
  `nmi/vitest-lifecycle-hook-exceptions` override and
  `vitest.storybook.setup.ts` may use hooks; a new exception is a policy change,
  so ask first.
- Keep `vi.mock`/`vi.hoisted` at the top (`hoisted-apis-on-top`). The string
  `vi.mock` overload is intentional (`prefer-import-in-mock` is off for partial
  mock typing).

### Assertion rules

- Begin each test with `expect.assertions(n)` or `expect.hasAssertions()`
  (`prefer-expect-assertions`), keep it to at most 5 `expect` calls
  (`max-expects`), and never leave a test with none (`expect-expect`).
- No `if`/ternary/loop logic or conditional `expect` in a test
  (`no-conditional-in-test`, `no-conditional-expect`): parametrise with
  `it.each`/`describe.each` (`prefer-each`, `consistent-each-for`).
- No `expect` outside a test and no value returned from a test
  (`no-standalone-expect`, `no-test-return-statement`).
- Async: `await expect(promise).resolves…`/`.rejects…`
  (`prefer-expect-resolves`), await `expect.poll`
  (`require-awaited-expect-poll`), no needless `async` wrapper inside `expect`
  (`no-unneeded-async-expect-function`), and always give `toThrow` a message or
  error (`require-to-throw-message`).
- Matchers: `toStrictEqual` over `toEqual`, `toBe` for primitives,
  `toBe(true)`/`toBe(false)` over truthy/falsy (`prefer-strict-equal`,
  `prefer-to-be`, `prefer-strict-boolean-matchers`), plus `toHaveLength`,
  `toContain`, and comparison/equality matchers over hand-built booleans. Use
  `toHaveBeenCalledTimes(n)`, `toHaveBeenCalledWith(...)`, or
  `toHaveBeenCalledExactlyOnceWith(...)` instead of bare `toHaveBeenCalled()`.
- Snapshots: no interpolation, keep them small, and give each a hint when a test
  has several (`no-interpolation-in-snapshots`, `no-large-snapshots`,
  `prefer-snapshot-hint`).

### Mock and type rules

- `vi.spyOn` instead of reassigning methods; `vi.mocked(fn)` instead of casts;
  `mockResolvedValue`/`mockRejectedValue` instead of
  `mockImplementation(() => Promise…)`; give `vi.fn<…>()` type parameters
  (`prefer-spy-on`, `prefer-vi-mocked`, `prefer-mock-promise-shorthand`,
  `require-mock-type-parameters`).
- Do not import from `__mocks__` (`no-mocks-import`) or reference a method
  detached from its object (`vitest/unbound-method`,
  `@typescript-eslint/unbound-method`).
- `@typescript-eslint/no-unsafe-*` and `no-non-null-assertion` are errors in
  tests: type parsed data as `unknown` and narrow it, and do not use `!`. In
  setup files use `globalThis`, not `window`.

### Verify before reporting

Run `npx eslint <changed test files>` (narrowest check) and report its exact
output or state it was **not run**. Format and type-check are separate gates
([Strict-TS](references/project-nmi-portal.md)).

## Coverage policy and the exclusion list as monitored debt

Unit coverage thresholds are **100% statements/branches/functions/lines**, and
the exclusion arrays are policy, not a suggested default (full detail in
[project-nmi-portal.md](references/project-nmi-portal.md)). Preserve them — but
do not treat the exclusion list as a sacred artifact. Every excluded path is an
invisible coverage hole that a green 100% hides. Therefore:

- When a change **adds to** an exclusion list, or would raise coverage only by
  excluding source, flag it explicitly as **coverage-policy drift requiring
  review**, not a routine edit — even though preserving existing exclusions is
  the default.
- Never copy unit thresholds, `reportOnFailure`, reporters, or exclusions to the
  Storybook lane; the Storybook coverage object does **not** define 100%
  thresholds. Do not generalize one lane's exclusions to the other.

## Reference routing

Load the **smallest sufficient** reference; project policy before API topics.

| Need                                                                                                       | Reference                                                           |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Project test ownership, scripts, unit config, coverage policy                                              | [project-nmi-portal.md](references/project-nmi-portal.md)           |
| Seven supplied contract suites, GREEN/RED/AMBER evidence                                                   | [supplied-test-contracts.md](references/supplied-test-contracts.md) |
| Storybook addon, Browser Mode, Test-panel compatibility, coverage                                          | [storybook-browser.md](references/storybook-browser.md)             |
| Vitest 5 removed APIs, migration, configuration safety                                                     | [vitest-5-compatibility.md](references/vitest-5-compatibility.md)   |
| Raw Vitest 5 API syntax (tests, mocks, matchers, hooks, fixtures, config, CLI, environments, type testing) | **`vitest-api-snapshot`** skill (separate, deletable at go-online)  |

Project source/configuration controls **local policy**; version-appropriate
official Vitest documentation controls **API validity**. Neither generic
examples nor the snapshot overrides applicable user requirements or safety.

## Evidence, provenance, and evals

Use [evals/](evals/) as test **definitions**, not executed evidence:
`activation-cases.md` and `project-governance-cases.md` (QAQ/RMI activation,
retrieval, P01–P22 governance, R01–R04 near-misses); `activation-cases.json`,
`source-mapping-results.json`, and `supplied-test-green-red-amber.json`
(machine-readable activation and seven-suite GREEN/RED/AMBER definitions). A
case definition or expected result is not evidence the case passed; required
behavior-critical `AMBER`/`FAIL`/`NHR` blocks deployment.

See [MAINTENANCE.md](MAINTENANCE.md) and [MERGE.md](MERGE.md) for provenance,
change history, rollback, and the audit record of this consolidation.
