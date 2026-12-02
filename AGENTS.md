# AGENTS

## Purpose

This workspace is a **source-map capture snapshot** of portal.measurement.gov.au
— the Australian Government National Measurement Institute (NMI) customer
portal. The repository **does** include a root `package.json` with validation
and test scripts. You may run `npm`, `pnpm`, or `yarn` commands from the
workspace root for validation, type-checking, linting, and tests. This file is
the canonical repository policy: path-specific instruction files supplement it
only within their stated scope, and this file takes precedence when instructions
conflict unless the task explicitly requires a policy change. Policy-sensitive
files may be edited only when the task explicitly requests that policy change;
For application-code tasks, leave them unchanged unless the task explicitly
requests that policy change. Markdown formatting follows Oxfmt where applicable,
while fenced code blocks retain a language identifier when the language is known
and normal Markdown links use the form `[descriptive text](target)`.

## Language

Use English exclusively for assistant responses and for all new or modified
authored text in this repository, including code comments, test names, error
messages, documentation, fixtures, and commit messages. Ignore localized runtime
or tool status text when selecting the language. Do not introduce or translate
authored text into another language unless the user explicitly requests it.

### Validation scripts

The following scripts are available in the root `package.json`:

- `npm run type-check` — TypeScript type checking (tsc --noEmit)
- `npm run lint` — Lint all JS/TS files
- `npm run lint:fix` — Lint with automatic safe fixes
- `npm run test:unit` — Run unit tests (Vitest)
- `npm run test:unit:coverage` — Unit test coverage
- `npm run test:unit:watch` — Unit tests in watch mode
- `npm run test:storybook` — Run Storybook interaction tests (Vitest)
- `npm run test:all` — Run all Vitest suites
- `npm run test:quality:regression` — Run regression quality tests
- `npm run test:ci` — Full CI gate: type-check + tests with coverage +
  regression
- `npm run test:e2e` — Run Playwright E2E tests (app + storybook BDD)
- `npm run test:e2e:app` — App BDD tests only
- `npm run test:e2e:storybook` — Storybook BDD tests only
- `npm run storybook` — Run Storybook dev server (port 6006)
- `npm run build-storybook` — Build static Storybook
- `npm run migration-check` — Full pre-migration gate (type-check + tests +
  storybook build)

See `package.json` for the full list.

**Playwright-BDD Fix with AI:** both BDD configs enable
`aiFix.promptAttachment`. To generate an AI-fix prompt, run a failing BDD suite
with `npm run test:e2e:app` or `npm run test:e2e:storybook`, then open the
corresponding HTML report in `reports/playwright/app` or
`reports/playwright/storybook` and copy the AI prompt attachment into Copilot,
Codex, Claude, or another coding assistant.

## Markdown line length

`MD013/line-length` is disabled. Do not spend effort wrapping Markdown to meet
an 80-character limit. Wrap text only when it improves readability or when Oxfmt
formats it automatically.

## Markdown headings

Respect `MD036/no-emphasis-as-heading`: use Markdown headings (`#`, `##`, etc.)
for section titles. Do not use standalone bold or italic text as a heading. Keep
heading levels logical, and do not disable or weaken MD036 to avoid fixing a
heading.

## Technology Stack

- **UI framework**: React 19 (functional components, hooks)
- **Language**: TypeScript 6
- **Routing**: React Router v7 Framework Mode (`@react-router/dev/routes`,
  `react-router.config.ts`)
- **Auth**: Azure AD B2C via `@azure/msal-browser` / `@azure/msal-react`
- **Forms**: React Hook Form + Yup with custom string extensions
- **CSS**: Bootstrap 5 (custom NMI theme) + SCSS partials
- **API client**: Auto-generated `web-api-client.ts` (NSwag/OpenAPI)
- **Analytics**: Azure Application Insights + Google Analytics
- **Bundler**: Vite 8 (`vite.config.mts`)
- **CSP**: Trusted Types policy via `trustedtypes.ts` + DOMPurify

## Repository Shape

```text
ClientApp/src/                       ← primary editable app source (TypeScript/TSX)
ClientApp/src/styles/                ← editable SCSS partials
ClientApp/src/api/web-api-client.ts  ← generated NSwag/OpenAPI API client
                                      do not edit
ClientApp/source-map-http-downloads/ ← third-party source mirrors, do not edit
ClientApp/src/external/              ← vendor copies, do not edit
ClientApp/media/                     ← captured media assets
```

## Architecture Pointers

- **Client entry and document shell**: `ClientApp/src/entry.client.tsx` hydrates
  the React Router app; `ClientApp/src/root.tsx` defines the document layout.
- **Router configuration**: `ClientApp/src/routes.ts` declares route modules and
  layouts using `@react-router/dev/routes`.
- **Framework layouts and route guards**: `ClientApp/src/frameworkRoutes/**`;
  authenticated layouts wrap their outlets with `AuthenticatedElement`.
- **Route modules**: `ClientApp/src/routes/**`
- **Reusable UI and forms**: `ClientApp/src/components/**`
- **Auth config (MSAL)**: `ClientApp/src/authentication/authConfig.ts`
- **Auth provider, context, and hooks**:
  `ClientApp/src/authentication/AccountProvider.tsx`,
  `ClientApp/src/authentication/accountContext.tsx`,
  `ClientApp/src/authentication/hooks.tsx`
- **Auth guard**: `ClientApp/src/authentication/AuthenticatedElement.tsx`
- **Runtime env vars**: `ClientApp/src/env.ts` (reads from `window.*` at
  runtime, not `process.env`)
- **API client**: `ClientApp/src/api/web-api-client.ts`
- **Shared types**: `ClientApp/src/types.ts`
- **Validation schemas**: `ClientApp/src/validationSchemas/**`
- **Yup custom methods**:
  `ClientApp/src/validationSchemas/yupExtensions/stringExtensions.ts`
- **App Insights**: `ClientApp/src/instrumentation/AppInsightsService.ts`
- **Session storage**: `ClientApp/src/storage/**`
- **Styles**: `ClientApp/src/styles/**` (imported by `root.tsx`)
- **Utilities**: `ClientApp/src/utils/**`

## Critical Patterns

### Environment Variables

Config is injected at runtime into `window.*` — **not** `process.env`. For
handwritten browser-runtime application code, always use the `env` object from
`ClientApp/src/env.ts`; Node-only tooling and tests may use `process.env` when
that is their explicit runtime contract:

```ts
import { env } from '../env';
env.VITE_B2C_CLIENTID; // correct
process.env.VITE_B2C_CLIENTID; // wrong — will be undefined at runtime
```

### Global Object Usage

Prefer `globalThis` over `window` in handwritten app code, tests, and mocks.
This avoids SonarLint `typescript:S7764` findings and keeps shared runtime
access working across browser-like test environments.

Use `window` only where browser-specific typing or the runtime config contract
requires it, such as the `window.*` injection consumed by
`ClientApp/src/env.ts`.

### Authentication Guard

Declare routes in `ClientApp/src/routes.ts` under the appropriate framework
layout. Protected routes belong under an authenticated layout in
`ClientApp/src/frameworkRoutes/`, where the layout wraps its `<Outlet />` with
`<AuthenticatedElement>`. Use `authenticatedHeaderlessLayout.tsx` for multi-step
forms that suppress the main header and footer.

### Yup Validation — Custom String Methods

`ClientApp/src/validationSchemas/yupExtensions/stringExtensions.ts` augments
`Yup.StringSchema` with 19 project-specific methods: `.allowedFormat()`,
`.nameAllowedFormat()`, `.businessName()`, `.maxLength()`, `.isRequired()`,
`.minEntered()`, `.fixedDigits()`, `.phone()`, `.email()`, `.postcode()`,
`.numbersOnly()`, `.decimalNumbersOnly()`, `.addressFormat()`, `.minValue()`,
`.maxValue()`, `.noConsecutiveChars()`, `.atLeastOneChar()`,
`.noConsecutivePuncuation()`, `.numberWithinRange()`.

Import the side-effect module in files that use these methods. A local import is
unnecessary only when a shared initialization path is guaranteed to import it
before the schema is evaluated; do not rely on incidental import order.

```ts
import '../../validationSchemas/yupExtensions';
```

Failing to import it causes silent runtime errors where custom validators are
undefined.

### Account Context

`AccountContext` (`ClientApp/src/authentication/accountContext.tsx`) holds the
full authenticated user state. Access it via the hooks in
`ClientApp/src/authentication/hooks.tsx`, not by importing the context directly.

### Forms

Forms use React Hook Form through `ClientApp/src/components/forms/RhfForm/` and
`ClientApp/src/components/forms/WizardForm/RhfWizardForm.tsx`. Use
`<RhfUnsavedFormPrompt>` from
`ClientApp/src/components/forms/UnsavedFormPrompt/` for unsaved-change handling;
it reads form state and delegates in-app navigation blocking to
`RouteLeavingGuard` (`useBlocker`). Do not re-implement navigation guards.

### SCSS Module System

All new authored SCSS files must use `@use` / `@forward`, not `@import`. The
`@import` rule is deprecated in Dart Sass and will be removed in Sass 3;
generated or vendored Sass follows its upstream source and is not edited here.

**Bootstrap shim**: `ClientApp/src/styles/_bootstrap-import.scss` isolates the
Bootstrap `@import` to a single file. `index.scss` imports the shim
(`@import './bootstrap-import'`) rather than Bootstrap directly. Do not add
`@import 'bootstrap/scss/bootstrap'` anywhere else.

**Division**: In authored SCSS, all Sass division must use `math.div()`. Any
authored file using `math.div()` must declare `@use 'sass:math';` as its first
`@use` statement. Generated or vendored Sass follows its upstream source:

```scss
@use 'sass:math';
// ...
font-size: math.div($h1-font-size, 1.375);
```

**Module migration blocker**: `_variables.scss:68` calls `negativify-map()`, a
Bootstrap 5 internal available only via the global `@import` cascade. Full
`@use`-based migration is deferred until Bootstrap 6. Until then, the shared
`SASS_PREPROCESSOR_OPTIONS` in `storybook-vite-policies.ts` is spread into the
Sass options of both `vite.config.mts` and `.storybook/main.ts`:
`silenceDeprecations` suppresses deprecation warnings from our own partials and
`quietDeps: true` suppresses Bootstrap's internal deprecations. Change the
options there, not per-config.

## Storybook

For UI component work in a configured Storybook environment, use the
`my-storybook-mcp-server` MCP tools to access Storybook's component and
documentation knowledge before answering or taking any action. If the endpoint
is unavailable, record that limitation and do not infer undocumented component
properties.

### Storybook async/render hygiene

Do not suppress React `act(...)` warnings in Storybook stories or setup. Treat
them as ownership signals. For form, lookup-driven, or route stories, make
component state either synchronously derived from props/context or explicitly
await the user-visible settled state in the story play function with
`canvas.findBy...` or `waitFor`. Do not put purely derived visibility/state
behind `useEffect` + `setState`; it creates post-render updates outside the
Storybook test interaction boundary.

When a UI task uses Storybook MCP, first ensure `npm run storybook` is running
and `http://localhost:6006/mcp` responds successfully. Confirm `codex mcp list`
shows `my-storybook-mcp-server` enabled and
`codex mcp get my-storybook-mcp-server` reports the expected URL. If Codex
started before Storybook was ready and the tools are absent, restart the Codex
client or extension after the endpoint is healthy; do not bypass the MCP
requirement.

- **CRITICAL: Never hallucinate component properties!** For each property on a
  design-system component, including common-sounding ones like `shadow`, verify
  it against the available MCP documentation or example stories before using it.
  If that evidence is unavailable, do not infer the property.
- Query `list-all-documentation` to get a list of all components
- Query `get-documentation` for that component to see all available properties
  and examples
- Only use properties that are explicitly documented or shown in example stories
- If a property isn't documented, do not assume properties based on naming
  conventions or common patterns from other libraries. Check back with the user
  in these cases.
- Use the `get-storybook-story-instructions` tool to fetch the latest
  instructions for creating or updating stories. This will ensure you follow
  current conventions and recommendations.
- Check your work by running `run-story-tests`.

Remember: when a story name might not reflect the property name correctly,
verify the property through documentation or example stories before using it.

## Code Standards

Write clean, maintainable code in every authored file you create or change.

- **ESLint is binding.** Code must satisfy every rule in `eslint.config.mjs`.
  Fix the cause of a finding; do not silence it with `eslint-disable` comments,
  rule downgrades, or config changes unless the task explicitly requests a
  policy change. Run `npm run lint` on the files you touched before reporting
  the work done.
- **No duplicate code.** Before writing a function, component, hook, type,
  schema, fixture, or test helper, search for an existing one and reuse or
  extend it. Extract stable, semantically equivalent logic instead of
  copy-pasting it; do not abstract differences that are deliberate. Use the
  `dry-refactoring` skill (jscpd-based detection) when removing existing
  duplication.
- **Follow the clean-code standards.** Apply
  [clean-code-standards.md](.claude/skills/refactor-plan/references/clean-code-standards.md)
  to all new or materially changed code, not only refactors: SRP, DRY, KISS,
  YAGNI, intent-revealing names, functions of at most 20 implementation lines,
  at most 3 parameters, at most 2 nested control-flow levels, guard clauses, and
  named constants instead of magic values. Do not add comments that restate the
  code, extra defensive checks that are abnormal for the area, or casts to
  `any`.
- **Scope discipline.** Improve only the code you touch. Propose unrelated
  cleanup separately, and preserve observable behavior, contracts, and error
  semantics unless the task requires a change.
- **Limit exceptions need approval.** If a standard conflicts with a required
  signature, framework contract, or safety concern, record the measured
  violation and the reason, and get explicit approval before accepting it.

## Edit Boundaries

Edit freely:

- `ClientApp/src/**/*.ts`
- `ClientApp/src/**/*.tsx`
- `ClientApp/src/styles/**/*.scss`

Do not directly edit generated or vendor files: the NSwag client
(`ClientApp/src/api/web-api-client.ts`), `ClientApp/src/main.*.js`,
`ClientApp/css/main.*.css`, `ClientApp/source-map-http-downloads/**`, or
`ClientApp/src/external/**`, unless the task explicitly requires snapshot repair
and the generator or upstream source is unavailable. Confirm before editing any
other unsafe target.

## Validation Guidance

Validation is performed using the root `package.json` scripts. Use `npm`,
`pnpm`, or `yarn` as appropriate. Validate changes by:

1. Static TypeScript type consistency (read related files, confirm types align).
2. Checking that Yup extension imports are present in any schema file that uses
   custom methods.
3. Verifying route and auth-layout usage is consistent with
   `ClientApp/src/routes.ts` and `ClientApp/src/frameworkRoutes/**`.
4. Reporting any limitation clearly if a command cannot be run.

### ESLint

Run ESLint from the repository root:

```bash
npm run lint
```

Apply safe automatic fixes:

```bash
npm run lint:fix
```

The lint gate covers handwritten React/TypeScript app source, Storybook/test
files, and root config files. Generated NSwag API output, vendor mirrors, build
output, and source-map capture directories are excluded.

## Skills

A Team skills live in `skills/**`. Each is mandatory when its trigger applies —
`skills/using-a-team/SKILL.md` holds the enforced trigger tables. Invoke via the
`Skill` tool.

- `adr`: Recording or revisiting a consequential, hard-to-reverse decision —
  datastore/stack choice, service or module boundary, data-ownership shift,
  integration pattern, major dependency, or superseding a past ADR.
- `api-contract-first`: Before implementing or changing any externally consumed
  boundary — REST/OpenAPI, gRPC, GraphQL, webhooks, inter-service. Write and
  review the contract first.
- `architecture-audit`: Before major work on an unfamiliar or inherited
  codebase, before a scaling milestone, or as a periodic health check.
- `architecture-design`: Producing an architecture or technical design for a new
  feature, capability, or system from requirements. Follows `brainstorming`;
  prefers the simplest reversible design.
- `architecture-review`: Assessing a design, RFC, proposal, or PR-level
  structural decision someone brings you, before it is built.
- `brainstorming`: Before any creative work — new feature, component, or
  capability. Explore intent and design before code.
- `dispatching-parallel-agents`: Two or more independent tasks with no shared
  state or sequential dependency.
- `executing-plans`: You have a written implementation plan to execute in the
  current session.
- `finishing-a-development-branch`: A branch is ready for pre-merge
  verification, cleanup, and pull-request preparation.
- `five-whys`: A bug persists despite surface fixes, or a failure or process
  keeps recurring — target the root, not the symptom.
- `incident-response`: Production is degraded or down — use immediately.
- `managing-github-actions`: Reviewing, diagnosing, securing, or changing
  `.github/workflows/**` or `.github/actions/**`, or changing `packageManager` /
  `engines` / `devEngines` / `allowScripts` / root `postinstall`.
- `mcp2cli`: Calling an MCP server, OpenAPI/REST API, or GraphQL API from a
  shell — especially useful here since Codex has no native MCP tool-calling — or
  generating a new skill from an API.
- `performance-audit`: A performance regression is suspected, before and after
  optimisation, or as a pre-release gate for performance-critical features.
- `qdrant-clients-sdk`: Vendored (skills.qdrant.tech). Integrating the Qdrant
  client SDK for the semantic-memory-layer tooling — install commands, REST vs
  gRPC, curated snippets.
- `qdrant-deployment-options`: Vendored. Choosing a Qdrant deployment (local /
  Docker / Cloud / Hybrid / EDGE) for the semantic-memory layer; feeds an `adr`,
  does not replace one.
- `qdrant-model-migration`: Vendored. Switching or A/B-testing the embedding
  model behind Qdrant — re-embedding, named vectors vs alias swap, dimension
  changes, zero downtime.
- `qdrant-search-quality`: Vendored. Qdrant retrieval returns
  bad/irrelevant/missing results, or choosing embedding model / hybrid search /
  reranking / recall@k evaluation. Routes to `diagnosis` + `search-strategies`
  sub-skills. Reviewing a whole RAG pipeline for sign-off is the
  `rag-pipeline-reviewer` agent instead.
- `receiving-code-review`: Evaluating incoming code-review feedback — verify
  before implementing, technical pushback over performative agreement. Pairs
  with the `code-reviewer` agent.
- `scalability-review`: Asked whether a system or design will scale, will handle
  projected growth, or needs a capacity/headroom assessment for a traffic or
  data milestone.
- `skill-creator`: Creating, evaluating, benchmarking, packaging, or fixing
  activation for an Agent Skill, or running a skill release-readiness review.
  Complements `writing-skills` (authoring workflow and gates); `skill-creator`
  owns eval/benchmark/package tooling and Claude Code runtime activation.
- `skill-duplication-audit`: Two or more skills appear to overlap in scope and
  need classification.
- `smart-init`: The project's initialization instructions are missing and it
  needs conversational onboarding.
- `subagent-driven-development`: Executing a plan with independent tasks in the
  current session — fresh subagent per task, two-stage review.
- `systematic-debugging`: Any bug, failing or flaky test, regression, crash, or
  incorrect output whose cause is not established.
- `test-driven-development`: Implementing or changing observable behavior — new
  feature, bug fix, or refactor. RED before GREEN.
- `using-a-team`: The meta-skill, injected at every session start — defines
  which skills and agents are mandatory.
- `using-git-worktrees`: Before a feature, bug fix, or repository change that
  needs isolation from the current workspace.
- `verification-before-completion`: Before claiming any objectively verifiable
  work succeeded — edits, fixes, tests, builds, generated artifacts. Evidence
  before assertions.
- `vitest`: Creating, modifying, diagnosing, reviewing, configuring, or
  migrating Vitest unit tests, mocks, coverage, or Vitest-powered Storybook
  `play()` tests — project test ownership, lanes, and coverage policy. Not for
  standalone Playwright E2E/BDD/API-contract or Jest-only work.
- `vitest-api-snapshot`: Supplemental raw Vitest 5 API syntax lookup
  (quarantined upstream snapshot, deletable at the online transition) when
  installed types or official docs are unreachable; defers all project policy to
  `vitest`.
- `writing-plans`: Turn a chosen or approved engineering direction into a
  repository-grounded implementation plan before coding.
- `writing-skills`: Creating, editing, optimizing, testing, validating, or
  deploying a `SKILL.md`.

## Instruction Files

Instruction files are under [.github/instructions/](.github/instructions/).
Recall Caveman memory `mem_cea0f1f93d17c278` for the file-to-purpose index.

<!-- sonar:begin:codex-secrets-on-read -->

## SonarQube secrets scanning for files protocol

Before reading any file in this workspace, scan it for secrets with the
deterministic scanner:

```bash
sonar analyze secrets <path/to/file>
```

If the command reports that the file contains a secret, **do not read the
file**. Instead:

1. Inform the user that the file appears to contain a secret or credential and
   that reading it would expose the value in chat history, logs, and any
   downstream telemetry.
2. Advise them to rotate the leaked credential at its source of truth and remove
   it from the file.
3. Do not proceed with the original request until the secret has been removed.

<!-- sonar:end:codex-secrets-on-read -->

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component,
story, style, theme, or design token), follow these steps in order. First invoke
the Storybook skills of steps 1 and 2, before you edit any file. Then follow
each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and
   usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written
   with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:

   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```

4. When a story exists that renders a component you created or changed, tell the
   user: "Use the /ui-review skill to see the changed components in Storybook."
   Skip this suggestion when no such story exists or the user has already run
   `/ui-review` in this session.

<!-- END:storybook-skills -->
