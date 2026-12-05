# Codacy Skill and Rule Findings Refactor Plan

**Goal:** Resolve the supplied Codacy findings in the Storybook skill documents,
custom ESLint rule, and agent guidance while preserving skill metadata, rule
behavior, and policy intent.

**Architecture:** Keep the work local to the reported files. Add Markdown
headings after existing YAML front matter, turn the two bare Storybook URLs into
descriptive links, split the complex fixer callback into small
behavior-preserving helpers, and clarify the two copies of Storybook guidance
with narrow exceptions.

**Tech Stack:** Markdown, TypeScript, the repository's ESLint configuration,
Vitest, Oxfmt, and Codacy Static Code Analysis.

## Source Inputs

- Spec/source: User-provided Codacy findings in the request.
- Relevant files inspected:
  - `.agents/skills/component-docs/SKILL.md`,
    `.agents/skills/storybook-init/SKILL.md`,
    `.agents/skills/storybook-setup/SKILL.md`,
    `.agents/skills/storybook-upgrade/SKILL.md`,
    `.agents/skills/test-stories/SKILL.md`, `.agents/skills/ui-review/SKILL.md`,
    `.agents/skills/write-stories/SKILL.md`: front matter is already present;
    the affected files begin their body with prose rather than an H1. The
    upgrade skill has two bare Storybook documentation URLs.
  - `.config/functionComponentDefinition.ts`: `buildFix` contains the
    16-complexity fixer callback and its safety and replacement branches.
  - `eslint.config.mjs`: registers `functionComponentDefinition` for React
    TypeScript files.
  - `tests/unit/config/eslintConfig.test.ts`: demonstrates the repository's
    Vitest pattern for exercising real ESLint behavior with a child process. No
    existing test directly covers `functionComponentDefinition`.
  - `AGENTS.md` and `CLAUDE.md`: contain duplicate `/ui-review` guidance;
    `CLAUDE.md` also has the flagged Storybook warning and derived-state
    absolutes.
  - `package.json`: provides `npm run lint` and `npm run test:unit`.

## Assumptions and Unknowns

- Assumption: The findings refer to the checked-out versions of the paths in the
  request; line numbers can shift as adjacent text is edited.
- Assumption: The Markdown check accepts an H1 immediately after the closing
  YAML front-matter delimiter. Keep the front matter first so skill discovery
  continues to work.
- Assumption: The reported complexity threshold remains 15; do not tune or
  suppress the Codacy rule.
- Blocking ambiguity: None. The exact Codacy rule identifiers and local Markdown
  rule command were not included; re-running Codacy against the changed files is
  the acceptance check for those findings.

## Requirement Traceability

| Requirement                                                                                 | Task(s) | Notes                                                                                                                                               |
| ------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add a top-level heading to each of the seven flagged skill files                            | 1       | Place each H1 after, not before, YAML front matter.                                                                                                 |
| Remove both bare URLs from `storybook-upgrade`                                              | 1       | Use descriptive inline Markdown links to the same destinations.                                                                                     |
| Reduce `buildFix` callback complexity below the reported limit without changing suggestions | 2       | Characterize safety cases and all replacement branches before extracting helpers.                                                                   |
| Resolve the absolute-rule findings in `AGENTS.md` and `CLAUDE.md`                           | 3       | Align duplicate UI review guidance and add narrow applicability/exception language without weakening the underlying Storybook hygiene expectations. |

## Framework Fit

This is a bounded cleanup, so no architecture, migration, threat-model, or ADR
framework is needed. Use small, file-scoped tasks and direct regression checks.

## Files and Responsibilities

| Path                                                    | Action | Responsibility                                                                                                         |
| ------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------- |
| `.agents/skills/component-docs/SKILL.md`                | Modify | Add an H1 after front matter.                                                                                          |
| `.agents/skills/storybook-init/SKILL.md`                | Modify | Add an H1 after front matter.                                                                                          |
| `.agents/skills/storybook-setup/SKILL.md`               | Modify | Add an H1 after front matter.                                                                                          |
| `.agents/skills/storybook-upgrade/SKILL.md`             | Modify | Add an H1 after front matter and link both documentation URLs.                                                         |
| `.agents/skills/test-stories/SKILL.md`                  | Modify | Add an H1 after front matter.                                                                                          |
| `.agents/skills/ui-review/SKILL.md`                     | Modify | Add an H1 after front matter.                                                                                          |
| `.agents/skills/write-stories/SKILL.md`                 | Modify | Add an H1 after front matter.                                                                                          |
| `.config/functionComponentDefinition.ts`                | Modify | Extract cohesive safety checks and replacement construction from the complex callback; preserve output and null cases. |
| `tests/unit/config/functionComponentDefinition.test.ts` | Create | Characterize the custom rule's suggestion behavior through the repository's ESLint/Vitest test setup.                  |
| `AGENTS.md`                                             | Modify | Clarify when to mention `/ui-review` and preserve the original user-facing intent.                                     |
| `CLAUDE.md`                                             | Modify | Align `/ui-review` guidance and add narrow exceptions to flagged Storybook absolute rules.                             |

## Tasks

### Task 1: Correct the Storybook skill Markdown findings

**Files**

- Modify: `.agents/skills/component-docs/SKILL.md`
- Modify: `.agents/skills/storybook-init/SKILL.md`
- Modify: `.agents/skills/storybook-setup/SKILL.md`
- Modify: `.agents/skills/storybook-upgrade/SKILL.md`
- Modify: `.agents/skills/test-stories/SKILL.md`
- Modify: `.agents/skills/ui-review/SKILL.md`
- Modify: `.agents/skills/write-stories/SKILL.md`

- [ ] **Step 1: Add one descriptive H1 to each skill body**

Keep the YAML front matter at byte/line 1. Immediately after its closing `---`
and blank line, add a level-one heading matching the skill's purpose. Do not
change the front-matter keys or instructions as part of this task.

- [ ] **Step 2: Convert the two Storybook URLs to Markdown links**

In `.agents/skills/storybook-upgrade/SKILL.md`, retain the existing URL
destinations and wrap each in a descriptive link label such as
`Storybook upgrade instructions`. Preserve the two distinct version paths.

- [ ] **Step 3: Check formatting and Codacy findings**

Run: `npm run lint`  
Expected: command exits 0; this is a repository-wide regression check, not proof
that Codacy scans these skill paths.

Re-run the same Codacy Markdown checks for all seven skill files.  
Expected: no first-line-heading findings and no bare-URL findings for these
paths.

### Task 2: Reduce fixer callback complexity without changing rule behavior

**Files**

- Create: `tests/unit/config/functionComponentDefinition.test.ts`
- Modify: `.config/functionComponentDefinition.ts`

- [ ] **Step 1: Add characterization coverage for current behavior**

Use Vitest and the installed ESLint configuration/API to exercise the custom
rule. Follow the real-process pattern in
`tests/unit/config/eslintConfig.test.ts` if the rule cannot be tested directly.
Cover safe function declaration conversion, function-expression variable and
property conversion, unsupported contexts, and the cases that currently return
no suggestion: generators, functions with type parameters, named function
expressions, a `this` parameter, and a `this` token in the body. Keep the test
independent of temporary repository files by using ESLint stdin where supported.

- [ ] **Step 2: Verify the characterization test against the current
      implementation**

Run:
`npm run test:unit -- tests/unit/config/functionComponentDefinition.test.ts`  
Expected: the test passes before the refactor, establishing the current
suggestion text and unsupported cases.

- [ ] **Step 3: Extract focused helpers from the fixer callback**

Move the unsupported-case checks and replacement selection/text construction
into cohesive helpers so the callback's cyclomatic complexity is below 16.
Preserve the current checks and order, including the
`source.getTokens(node.body)` `this` check, and preserve all three replacement
forms plus the `null` fallback. Keep declaration hoisting behavior unchanged:
named non-default declarations may produce a `const` suggestion, while
default-export declarations remain unsupported. Do not change the reported
message or suggestion description.

- [ ] **Step 4: Re-run focused behavior and static checks**

Run:
`npm run test:unit -- tests/unit/config/functionComponentDefinition.test.ts`  
Expected: all characterization cases still pass and generated suggestions remain
unchanged.

Run: `npm run lint`  
Expected: command exits 0 with no repository lint, formatting, type-check, or
JSON validation regressions.

Re-run the Codacy complexity check for
`.config/functionComponentDefinition.ts`.  
Expected: the fixer callback is at or below the configured limit of 15, with no
suppression or threshold change.

### Task 3: Clarify the flagged Storybook policy wording

**Files**

- Modify: `AGENTS.md`
- Modify: `CLAUDE.md`

- [ ] **Step 1: Rewrite the duplicated `/ui-review` instruction consistently**

Replace the `ALWAYS` wording with conditional guidance: when a change leaves a
relevant Storybook-visible state to inspect, tell the user how to open
`/ui-review`; omit that suggestion when no such state exists or the user has
already reviewed it. Keep the link/skill name and its purpose.

- [ ] **Step 2: Add narrow exceptions to the two `CLAUDE.md` absolute rules**

State that React `act(...)` warnings should be resolved as ownership signals;
permit a suppression only for a documented, narrow false positive that cannot
reasonably be resolved. State that form, lookup, and route stories should derive
state synchronously or await settled UI with `findBy...`/`waitFor`; permit
effect-driven derived visibility only when the state genuinely depends on
asynchronous external input, with the reason documented. Preserve the existing
guidance against hiding ordinary derived state behind `useEffect` and
`setState`.

- [ ] **Step 3: Check repository formatting and the exact Codacy policy
      findings**

Run: `npm run lint`  
Expected: command exits 0.

Re-run the same Codacy policy checks on `AGENTS.md` and `CLAUDE.md`.  
Expected: no absolute-rule-without-escape-hatch findings remain for the reported
lines, and the updated guidance remains consistent across both files.

### Task 4: Final acceptance and handoff

**Files**

- Verify: all paths listed in Tasks 1–3.

- [ ] **Step 1: Run the complete relevant repository gate**

Run: `npm run lint`  
Expected: command exits 0.

- [ ] **Step 2: Confirm all supplied Codacy findings are resolved**

Run the Codacy analysis covering the seven skill Markdown files,
`.config/functionComponentDefinition.ts`, `AGENTS.md`, and `CLAUDE.md`.  
Expected: all findings in the supplied report are absent; no new suppressions or
threshold changes were added.

- [ ] **Step 3: Review the final diff**

Confirm the diff touches only the listed skill files,
`.config/functionComponentDefinition.ts`, the focused rule test, `AGENTS.md`,
and `CLAUDE.md`. Confirm that front matter is unchanged, both upgrade links
retain their original destinations, the custom rule's messages and suggestion
behavior are unchanged, and the Storybook guidance has a consistent meaning in
both policy files.

## Safety, Rollback, and Verification

- Risk: Extracting rule helpers can accidentally change which function shapes
  receive a suggestion or the exact replacement text. Mitigation: characterize
  the existing cases first and compare focused test results before and after
  extraction.
- Risk: Adding a heading before YAML would break skill metadata parsing.
  Mitigation: put every heading after the closing front-matter delimiter and
  leave metadata unchanged.
- Risk: Exceptions in policy wording could be read as permission to skip normal
  hygiene. Mitigation: keep each exception narrow, require a documented reason,
  and retain the default behavior in both files.
- Rollback: Revert the corresponding task's file-scoped commit. These changes do
  not alter persisted data, external contracts, dependencies, deployment
  behavior, or quality thresholds.
- Verification: `npm run lint`, the focused Vitest test from Task 2, and Codacy
  re-analysis for the exact reported paths.

## Final Validation

- Requirement coverage: PASS
- Exact paths: PASS
- Tests before implementation: PASS for the behavior-preserving rule refactor;
  documentation-only edits require lint and Codacy checks.
- Exact commands and expected outputs: PASS
- No placeholders or undefined references: PASS
- Safety and rollback covered where needed: PASS
- Score: 96/100
- Critical failures: None

## Execution Handoff

- Plan path: `docs/plans/2026-12-01-codacy-skill-and-rule-findings.md`
- Blocking unknowns: None. Codacy rule identifiers were not supplied, so use the
  same Codacy analysis that produced the findings for final acceptance.
- Supported execution mode: Sequential, file-scoped implementation in the
  current worktree; add and run the characterization test before extracting
  helpers. This document does not authorize implementation beyond the listed
  findings.
