# CLAUDE.md

## Workspace

This is a source-map capture snapshot of `portal.measurement.gov.au`, the NMI
customer portal. Work from the repository root; `package.json` contains the
validation scripts.

- Node >= 24.21.0 is required by `engines` and `devEngines.onFail`.
- `postinstall` runs `patch-package`; patched dependencies in `patches/` are
  applied automatically.

## Repository policy

`AGENTS.md` is the canonical repository policy and wins when instructions
conflict, unless the task explicitly requires a policy change.

- Write all new or modified authored text in English: code comments, test names,
  error messages, documentation, fixtures, and commit messages.
- Edit policy-sensitive files only when the task explicitly requests that policy
  change.
- Before reading any file, run `sonar analyze secrets <path>`. If it reports a
  secret, do not read the file: tell the user to rotate the credential and
  remove it from the file, and do not continue the request until it is removed.

## Validation

- Dev server: `npm run dev` (`react-router dev`).
- Production build: `npm run build` (`react-router build`).
- The production build also creates the redirect bundle.
- Start Storybook with `npm run storybook` (port 6006).
- Build Storybook with `npm run build-storybook`.
- Type and lint: `npm run type-check`, `npm run lint`, `npm run lint:rules`.
- Data and tests: `npm run validate:json`, `npm run test:unit`,
  `npm run test:storybook`.
- Full gates: `npm run test:ci`, `npm run migration-check`.
- BDD: `npm run test:e2e:app` and `npm run test:e2e:storybook`.

Vitest runs use
`node --max-old-space-size=8192 ./node_modules/vitest/vitest.mjs` with
`--configLoader bundle`. Use the appropriate `vitest.unit.config.ts` or
`vitest.storybook.config.ts` config for targeted tests. The watch script retains
the heap setting.

BDD configs enable `aiFix.promptAttachment`; for a failing suite, open the HTML
report under `reports/playwright/app` or `reports/playwright/storybook` and copy
the AI-fix attachment into the coding assistant.

## Markdown

`MD013/line-length` is disabled. Wrap only for readability or Oxfmt. Use real
Markdown headings; do not use emphasis as headings or weaken
`MD036/no-emphasis-as-heading`.

## Stack

React 19, TypeScript, React Router v7 Framework Mode, Azure Active Directory
(AD) B2C/MSAL, React Hook Form/Yup, Bootstrap 5/Sassy CSS (SCSS), NSwag API
client, Application Insights/Google Analytics, Vite 8, Trusted Types, and
DOMPurify.

## Storybook Model Context Protocol (MCP) and act() rules

For UI work, use the configured `my-storybook-mcp-server` for component and
documentation knowledge. If unavailable, record that limitation and do not infer
undocumented properties. Verify every design-system property with `docs-list`
and `docs-show`; use `get-storybook-story-instructions` and finish with
`test-run`.

Do not suppress React `act(...)` warnings; treat them as ownership signals.
Form, lookup, and route stories should derive state synchronously. When a story
cannot, await the settled UI with `findBy...`/`waitFor` in its play function and
note why. Do not hide derived visibility behind `useEffect` plus `setState`.

When using Storybook MCP, start `npm run storybook`, verify
`http://localhost:6006/mcp` and the configured server, and restart the client if
the tools were unavailable before Storybook became ready. Never guess a prop;
ask the user when documentation or examples do not establish it.

## Edit boundaries

Edit freely: `ClientApp/src/**/*.ts`, `ClientApp/src/**/*.tsx`, and
`ClientApp/src/styles/**/*.scss`.

Do not directly edit generated or vendor files: the NSwag client,
`ClientApp/src/main.*.js`, `ClientApp/css/main.*.css`,
`ClientApp/source-map-http-downloads/**`, or `ClientApp/src/external/**`, unless
the task explicitly requires snapshot repair and the generator/upstream source
is unavailable. Confirm before editing any other unsafe target.

## Architecture pointers

Client entry and document shell: `ClientApp/src/entry.client.tsx` hydrates the
React Router app; `ClientApp/src/root.tsx` defines the document layout. Router
configuration: `ClientApp/src/routes.ts` declares route modules and layouts
using `@react-router/dev/routes`. Framework layouts and route guards are in
`ClientApp/src/frameworkRoutes/**`; authenticated layouts wrap their outlets
with `AuthenticatedElement`. Route modules: `ClientApp/src/routes/**`;
components and forms: `ClientApp/src/components/**`; authentication:
`ClientApp/src/authentication/**`; runtime environment: `ClientApp/src/env.ts`;
API: `ClientApp/src/api/web-api-client.ts`; shared types:
`ClientApp/src/types.ts`; schemas: `ClientApp/src/validationSchemas/**`;
instrumentation: `ClientApp/src/instrumentation/AppInsightsService.ts`; storage:
`ClientApp/src/storage/**`; styles: `ClientApp/src/styles/**` (imported by
`root.tsx`); utilities: `ClientApp/src/utils/**`.

## Critical patterns

- Browser runtime configuration is injected through `window.*`; handwritten
  browser code must use `env` from `ClientApp/src/env.ts`, not `process.env`.
- Prefer `globalThis` over `window` except where browser-specific typing or the
  runtime configuration contract requires `window`.
- Declare routes in `ClientApp/src/routes.ts` under the appropriate framework
  layout. Protected routes belong under an authenticated layout in
  `ClientApp/src/frameworkRoutes/`, where the layout wraps its `<Outlet />` with
  `<AuthenticatedElement>`. Use `authenticatedHeaderlessLayout.tsx` for
  multi-step forms that suppress the main header and footer. Use authentication
  hooks, not `AccountContext` directly.
- Custom Yup methods live in
  `ClientApp/src/validationSchemas/yupExtensions/stringExtensions.ts`. Schema
  files using them must import the side-effect module, for example
  `import '../../validationSchemas/yupExtensions';`.
- Forms use React Hook Form through `ClientApp/src/components/forms/RhfForm/`
  and `ClientApp/src/components/forms/WizardForm/RhfWizardForm.tsx`. Use
  `<RhfUnsavedFormPrompt>` from
  `ClientApp/src/components/forms/UnsavedFormPrompt/` for unsaved-change
  handling; it reads form state and delegates in-app navigation blocking to
  `RouteLeavingGuard` (`useBlocker`). Do not reimplement navigation guards.
- New authored SCSS uses `@use`/`@forward`; authored Sass division uses
  `math.div()` with `@use 'sass:math'` first. Do not add Bootstrap imports
  beyond `ClientApp/src/styles/_bootstrap-import.scss`.
- Bootstrap 5's `negativify-map()` keeps full `@use` migration deferred. The
  shared `SASS_PREPROCESSOR_OPTIONS` (`quietDeps: true`, `silenceDeprecations`)
  in `storybook-vite-policies.ts` is spread into the Sass options of both
  `vite.config.mts` and `.storybook/main.ts`; change it there, not per-config.

## Code standards

Write clean, maintainable code in every authored file you create or change.
`AGENTS.md` ("Code Standards") is canonical; the requirements are:

- **ESLint is binding.** Code must satisfy every rule in `eslint.config.mjs`.
  Fix the cause of a finding; do not add `eslint-disable` comments, downgrade
  rules, or edit the config unless the task explicitly requests a policy change.
  Run `npm run lint` on touched files before reporting the work done.
- **No duplicate code.** Search for an existing function, component, hook, type,
  schema, fixture, or test helper before writing a new one; reuse or extend it.
  Extract stable, semantically equivalent logic instead of copy-pasting. Use the
  `dry-refactoring` skill (jscpd) to remove existing duplication.
- **Follow the clean-code standards** in
  [clean-code-standards.md](.claude/skills/refactor-plan/references/clean-code-standards.md)
  for all new or materially changed code: SRP, DRY, KISS, YAGNI,
  intent-revealing names, at most 20 implementation lines per function, at most
  3 parameters, at most 2 nested control-flow levels, guard clauses, and named
  constants. Do not add restating comments, abnormal defensive checks, or `any`
  casts.
- Improve only the code you touch, preserve observable behavior, and get
  explicit approval before accepting any limit exception.

## Skills

Mandatory A Team triggers and procedures are defined in
`skills/using-a-team/SKILL.md`; follow them rather than duplicating the table
here.

## Instruction files

Use the applicable guidance in `.github/instructions/`, especially
`snapshot-boundaries.instructions.md`, `yup-extension-guard.instructions.md`,
`Route-security-review.instructions.md`, `config-policy.instructions.md`,
`code-change-discipline.instructions.md`, and
`generated-and-tracked-boundaries.instructions.md`.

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
