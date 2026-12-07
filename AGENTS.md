# AGENTS.md

## Repository and authority

- NMI customer portal (`portal.measurement.gov.au`), a source-map capture
  snapshot with a root `package.json` and runnable validation scripts. Work from
  the active repository/worktree root.
- Stack: React 19, TypeScript 6, React Router v7 Framework Mode, MSAL/Azure AD
  B2C, React Hook Form/Yup, Bootstrap 5/SCSS, NSwag, Application Insights/Google
  Analytics, Vite 8, Trusted Types/DOMPurify.
- This file is the canonical shared repository policy. Applicable nested and
  path-specific instructions supplement it within their scope; do not treat
  native client discovery/precedence as changed by this policy. Escalate
  material conflicts rather than silently overriding policy. Only an explicit
  policy-change task may change policy-sensitive files.
- Use English for assistant responses and all authored text (including comments,
  tests, errors, docs, fixtures and commits) unless explicitly requested
  otherwise; ignore localised tool output when choosing language.
- Node >= 24.21.0 is the documented floor (`engines`, `devEngines.onFail`);
  `postinstall` applies `patch-package` patches in `patches/`. Verify the active
  manifest and CI baseline. Python scripts must remain compatible with Python
  3.14. Preserve ESM tooling conventions.
- Use the package manager declared by the active manifest and lockfile. Existing
  `npm run` examples name root scripts; do not use the corresponding `pnpm run`
  or `yarn run`. Do not create competing lockfiles or change runtime/tool
  versions without authorisation.

## Safety and edit boundaries

- Preserve existing working-tree changes. Confirm the worktree, branch and
  authorised scope before editing; do not revert unrelated edits.
- Within the authorised task, editable application paths are
  `ClientApp/src/**/*.ts`, `ClientApp/src/**/*.tsx` and
  `ClientApp/src/styles/**/*.scss`.
- Do not directly edit `ClientApp/src/api/web-api-client.ts` (NSwag) unless the
  task explicitly requires snapshot repair and the generator/upstream source is
  unavailable. Confirm before editing other unsafe targets; fix generated
  artefacts through their authoritative sources where possible.
- Do not change policy, quality profiles, exclusions, coverage gates, CI or
  governed artefacts merely to pass checks. Do not introduce lint suppressions,
  unjustified casts, or artificial wrappers to evade analysis. Intentional
  negative type tests may use justified `@ts-expect-error` only when permitted
  by existing policy.

Do not disclose detected secrets or raw secret-bearing scanner output. The
protocol applies to agent-initiated reads, including supporting instructions;
automatic host loading requires separately configured enforcement.

## Required discovery and workflow

1. Before editing, identify the target worktree, applicable instruction files,
   requirements, existing changes, relevant source symbols, current tests and
   baseline diagnostics. Discover nested `AGENTS.md`, host-specific rules and
   matching `.github/instructions/` guidance; do not assume a link loads policy
   automatically. For repository onboarding, use `docs/codebase/` as the
   concise, source-grounded knowledge set and consult the maintained detailed
   guides as needed. `docs/CODEMAPS/` is retained as a historical baseline, not
   current guidance.
2. Read [skill routing](docs/agent-instructions/skill-routing.md) and
   `skills/using-a-team/SKILL.md` at task intake; invoke mandatory skills when
   their triggers apply. Use native host mechanisms where available, otherwise
   explicitly read the skill and required references; report unavailable
   mandatory capabilities.
3. For application architecture, auth, routing, forms, validation, environment,
   styles or UI work, read
   [project patterns](docs/agent-instructions/project-patterns.md) before design
   or edits.
4. Before code or test changes, read
   [verification reference](docs/agent-instructions/verification.md) and
   [clean-code standards](.claude/skills/refactor-plan/references/clean-code-standards.md).
   Before selecting validation or reporting completion, read the verification
   reference if not already loaded.
5. Apply matching instructions under `.github/instructions/`, especially
   `snapshot-boundaries.instructions.md`, `yup-extension-guard.instructions.md`,
   `config-policy.instructions.md`, `code-change-discipline.instructions.md` and
   `generated-and-tracked-boundaries.instructions.md`. Use available repository
   files to discover scope; Caveman memory `mem_cea0f1f93d17c278` is an optional
   index, not an authority or prerequisite.
6. If required guidance, source, tooling or approval is unavailable, identify
   the missing item and mark the affected work BLOCKED; do not guess. Continue
   unaffected authorised work only when safe and consistent with the secrets
   protocol.

## Preventative engineering rules

Apply to all new or materially changed authored code, tests, stories, scripts,
styles and instructions. Preserve observable behaviour, business contracts,
accessibility, security and test integrity. Scanner compliance is not permission
to change behaviour. Report findings using these stable rule IDs.

- **ENG-001 — Async sequencing (S9382):** prove independence before using
  `Promise.all` or bounded concurrency. Await dependent DOM/user interactions,
  React state, persistence and ordered assertions sequentially. Preserve
  failure, cleanup and cancellation semantics; never use unawaited
  `forEach(async ...)`, arbitrary sleeps or scanner-evasion wrappers.
- **ENG-002 — Prototype safety (S6643):** do not add, modify or remove native
  prototype properties. Use local test doubles, application-owned mocks or
  isolated fixtures. Investigate existing mutation/restoration together; do not
  remove cleanup independently. Restore authorised temporary non-prototype state
  even on failure.
- **ENG-003 — Regex complexity (S8786):** avoid ambiguous overlapping repetition
  and uncontrolled backtracking; assess input provenance and bounds. Prefer
  simple deterministic parsing where equivalent. Verify
  match/capture/replacement behaviour, valid/invalid/boundary/long inputs and
  time-bounded worst-case performance.
- **ENG-004 — Imports (S3863):** consolidate compatible imports from the same
  module specifier; preserve type-only versus runtime imports, aliases, side
  effects, import ordering and ESM semantics. Use inline type modifiers where
  supported.
- **ENG-005 — DOM attributes (S7761):** prefer `dataset` for equivalent `data-*`
  attributes on supported elements. Preserve key mapping, empty strings and
  missing `null`/`undefined` semantics; use
  `Object.hasOwn(element.dataset, key)` for presence when supported. Never
  substitute truthiness for presence or cast unsafely.
- **ENG-006 — Optionality (S4782):** inspect effective `strictNullChecks` and
  `exactOptionalPropertyTypes`; distinguish omission, required values, explicit
  undefined and null. Remove only genuinely redundant syntax; preserve exported
  types and call sites; add compile-time contract tests where needed.
- **ENG-007 — Error semantics (S7786):** use `TypeError` for type failures,
  `RangeError` for range failures, existing domain errors where appropriate, and
  `Error` for genuinely generic failures. Preserve messages, causes, propagation
  and intended synthetic test scenarios; check downstream handlers and
  telemetry.
- **ENG-008 — Accessibility (S6819):** prefer appropriate native HTML semantics.
  Use `<output>` only when it fits the actual content; preserve live
  announcements, accessible names, role queries, focus, keyboard and styling.
  Verify applicable browser and accessibility behaviour; do not assume tag
  substitution is sufficient.
- **ENG-009 — Semantic DRY (jscpd):** search existing functions, components,
  hooks, types, schemas, fixtures and helpers first. Compare complete enclosing
  implementations, invariants, side effects, ownership and reasons to change;
  assess overlapping clone families together. Use `dry-refactoring` for existing
  duplication. Do not couple independent rules or introduce metric-only
  abstractions.
  - **ENG-009a — No duplicate code.** Before writing a function, component, hook
    type, schema, fixture, or test helper, search for an existing one and reuse
    or extend it. Extract stable, semantically equivalent logic instead of
    copy-pasting it; do not abstract differences that are deliberate. Use the
    `dry-refactoring` skill (jscpd-based detection) when removing existing
    duplication.
- **ENG-010 — Validation contracts:** preserve field paths, required/optional
  values, defaults, transformations, conditional rules, error messages,
  evaluation semantics and API compatibility. Characterise behaviour before
  consolidating shared rules; keep independently governed business requirements
  separate.
- **ENG-011 — Deterministic tests:** isolate fixtures, mocks, storage, timers
  and mutable state; restore them reliably. Await user-visible settled state
  with `findBy...` or `waitFor` where needed; never suppress `act(...)`
  warnings. Parameterise only equivalent scenarios; retain distinct business
  assertions and negative cases. No new unhandled rejections, unexpected console
  errors or flaky ordering.
- **ENG-012 — Markdown/agent contracts (MD041):** preserve required YAML
  frontmatter at the beginning of agent/skill files. Use a body H1 where the
  host permits it, logical heading levels and real headings (MD036). MD013 is
  disabled; wrap for readability/Oxfmt. Preserve language identifiers on known
  fenced code and descriptive links. Never alter metadata or weaken lint to
  satisfy a heading rule.
- **ENG-013 — CSS validity:** use supported properties for the browser baseline.
  Investigate obsolete/unknown declarations (including `speak`), generated
  ownership, visual and accessibility effects. Fix authoritative generators, not
  generated output, unless explicitly authorised; no speculative replacements.
- **ENG-014 — Impact analysis:** before material changes, trace direct and
  transitive upstream inputs/callers/contracts and downstream consumers, state,
  storage, telemetry, UI, tests and governance to an evidenced boundary. Record
  changed symbols, behavioural invariants, risk, regression scenarios and
  unknown boundaries. Scale depth to risk; never assert no impact without
  evidence.
- **ENG-015 — Verification:** inspect the final diff; run applicable configured
  checks, preserve the configured 100% coverage gates, and resolve newly
  introduced errors/warnings. Record commands, exit codes, actual results,
  pre-existing failures and NOT RUN checks. No COMPLETE/READY with mandatory
  failures or missing required evidence.
  - **ENG-016 — SCSS Module System**: All new authored SCSS files must use
    `@use` / `@forward`, not `@import`. The `@import` rule is deprecated in Dart
    Sass and will be removed in Sass 3; generated or vendored Sass follows its
    upstream source and is not edited here.
  - **ENG-016a — Bootstrap shim**: `ClientApp/src/styles/_bootstrap-import.scss`
    isolates the Bootstrap `@import` to a single file. `index.scss` imports the
    shim (`@import './bootstrap-import'`) rather than Bootstrap directly. Do not
    add `@import 'bootstrap/scss/bootstrap'` anywhere else.
  - **ENG-016b — Division**: In authored SCSS, all Sass division must use
    `math.div()`. Any authored file using `math.div()` must declare
    `@use 'sass:math';` as its first `@use` statement.
- **ENG-017 — Bounded test assertions (`vitest/max-expects`):** keep each test
  focused on one behavior and within the configured expectation limit. Split
  independently meaningful behaviors into separate tests; do not remove, weaken,
  or hide assertions just to satisfy the limit.
- **ENG-018 — No unused imports (`sonarjs/unused-import`):** remove imports that
  are not used by the file. Consolidate or correct imports when needed; do not
  retain dead imports through lint suppressions or configuration changes.
- **ENG-019 — No unused variables (`@typescript-eslint/no-unused-vars`):**
  remove unused declarations and parameters, or use them where the intended
  behavior requires it. Do not prefix, rename, or suppress a value merely to
  evade the configured rule; preserve required public and framework contracts.
- **ENG-020 — No dead stores (`sonarjs/no-dead-store`):** avoid assigning a
  value that is overwritten before it is read. Remove the redundant write or
  restructure the logic so each assignment has a clear use, preserving
  evaluation order and side effects.
- **ENG-021 — Typed Vitest mocks (`vitest/require-mock-type-parameters`):**
  supply the required explicit type parameters when creating Vitest mocks so
  mocked functions retain the intended argument and return types. Derive types
  from the real contract where possible; do not use `any` or unsafe casts to
  bypass typing.

## Code Standards

- ESLint is binding (`eslint.config.mjs`); fix causes rather than suppress
  findings. Apply SRP, DRY, KISS, YAGNI, intent-revealing names, guard clauses,
  named constants, at most 20 implementation lines per function, 3 parameters
  and 2 nested control-flow levels. Do not add restating comments, abnormal
  defensive checks or casts to `any`.
- If a clean-code limit conflicts with a required signature, framework contract
  or safety concern, record the measured violation and get explicit approval
  before accepting it. Preserve scope; propose unrelated cleanup separately.
- React render must remain pure: no storage writes, API calls, telemetry or
  unrelated state updates during render. Derive pure visibility/state
  synchronously, not with effect-plus-state. Use appropriate event/effect
  boundaries, actual reactive dependencies, cleanup and StrictMode-safe
  lifecycle behaviour. Do not suppress hook dependency or `act(...)` warnings.
- Use documented design-system props and example stories; ask when the evidence
  is unclear. Prefer `globalThis` in handwritten code/tests/mocks except for
  browser-specific contracts. Browser runtime configuration uses `env` from
  `ClientApp/src/env.ts`, not `process.env`.
- Use authentication hooks rather than direct account context access in
  application consumers; protect routes with the correct authenticated layouts.
  Preserve established form guards and Yup extension initialisation; consult the
  project patterns reference.
- When a scanner conflicts with intended behaviour, establish source evidence,
  alternatives and regression risks. Escalate for an owner decision; retention
  alone does not authorise suppression, changed thresholds or a passing
  disposition.

## Validation and completion

- Root script names: `npm run type-check`, `npm run lint`, `npm run test:unit`,
  `npm run test:storybook`, `npm run test:ci`, `npm run test:e2e:app`,
  `npm run test:e2e:storybook`, `npm run migration-check`. Read the verification
  reference for remaining commands, targeted Vitest configuration, builds and
  BDD reports.
- Before editing, establish the applicable baseline and regression strategy. Use
  characterisation tests before risky refactoring and RED–GREEN–REFACTOR for
  behavioural changes. Apply the smallest coherent correction within authorised
  scope.
- Run root lint (or verified scoped equivalent for local iteration), type-check
  and impacted tests; include applicable SonarQube, jscpd, Markdown, CSS,
  Python, formatting, accessibility, contract and governance checks. Use actual
  repository commands; do not invent scripts or install new tools merely to
  report a pass.
- Before merge readiness, run all mandatory repository gates (including
  configured coverage, full unit/Storybook, E2E and applicable integration
  checks). Never lower thresholds or weaken assertions. A baseline failure is
  evidence, not a waiver.
- Final report: changed files, related ENG IDs, upstream/downstream risks,
  commands/results, pre-existing failures, unexecuted checks and remaining
  approvals. COMPLETE/READY only when all applicable mandatory gates and
  approvals pass; otherwise PARTIAL, BLOCKED or UNRECONCILED (conflicting
  evidence).

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (creating, changing, or deleting a
component, story, style, theme, or design token), follow these steps in order.
Invoke the skills in steps 1 and 2 before editing any file, then follow each
skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and
   usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written
   with the current best practices for this Storybook version and this project.
3. If `.storybook/main.ts` lists `@storybook/addon-vitest`, test stories with:

   ```sh
   npx storybook tools test run [files...]
   npx storybook tools test run --changed
   ```

   Skip this step when the Vitest addon is not configured.

4. After a visible UI change, end the reply with this line:

   `Use the /ui-review skill to see the changed components in Storybook`

   This offers the skill; create a review only when the user asks for one.

When asked about a component's props, API, or usage, use `/component-docs`. When
asked for a review or to see components or stories, use `/ui-review`.

<!-- END:storybook-skills -->
