# Skill routing

Read this at task intake, after [AGENTS.md](../../AGENTS.md). It maps a task to
the skills under `.agents/skills/`, `.claude/skills/`, `skills/` and
`.github/skills/`.

## Authority and precedence

- [skills/using-a-team/SKILL.md](../../skills/using-a-team/SKILL.md) is the
  authoritative table of mandatory skills and agents (brainstorming, TDD,
  debugging, verification, reviews, ADRs, CI changes, skill authoring). Do not
  copy it here; apply it first.
- This file adds only the portal-specific routes: React, TypeScript, Storybook,
  accessibility, refactoring and security work that `using-a-team` does not
  cover.
- Where two skills overlap, use the first one listed in the table below. If
  scope still conflicts, apply `skill-duplication-audit` rather than choosing
  silently.
- If a skill named here is unavailable in the host, read its `SKILL.md`
  directly. If it cannot be read, report it and mark the affected work BLOCKED.

## Locations

| Location          | Contents                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------- |
| `.agents/skills/` | Repository-specific skills, including the focused `security-review` skill.                      |
| `skills/`         | Canonical team skills. `.claude/skills/<name>` symlinks to these (for example `vitest`).        |
| `.claude/skills/` | Claude Code skills: team skills plus React, Storybook, accessibility and review skills.         |
| `.github/skills/` | Copilot-oriented skills. Some set `disable-model-invocation: true` and run only when requested. |

## Routes by task

### React and TypeScript

| Situation                                                               | Skill                                                                                   |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Writing or reviewing TypeScript (strict mode, ESLint or Sonar findings) | `typescript-expert`                                                                     |
| Typing components, hooks and events                                     | `react-dev`                                                                             |
| `useEffect`, derived state, data fetching, state synchronisation        | `react-useeffect` (render must stay pure and derive state synchronously)                |
| Hooks, composition, general component design                            | `react-patterns`; `composition-patterns` (`.github`) for boolean-prop sprawl            |
| Loading, error and empty states                                         | `react-ui-patterns`                                                                     |
| Render performance, bundle size, route modules                          | `react-best-practices` (`.github`, tuned to React 19 + React Router v7 + Vite)          |
| Diagnosing one slow component                                           | `react-component-performance`                                                           |
| React Aria Components or accessible primitives                          | `react-aria`; also the `react-aria` MCP server for page docs                            |
| Choosing global or server state tooling                                 | `react-state-management` (advisory; the app uses React Hook Form, not Redux or Zustand) |

### Storybook and UI

Follow the Storybook section of AGENTS.md for visible UI changes. The skills are
invoked in this order.

| Step | Situation                                                       | Skill                                                    |
| ---- | --------------------------------------------------------------- | -------------------------------------------------------- |
| 1    | Before editing UI: find reusable components, props and examples | `component-docs`                                         |
| 2    | Creating or changing a component or story                       | `write-stories`                                          |
| 3    | Running story tests, including accessibility checks             | `test-stories`                                           |
| 4    | A rendered review of changed components was requested           | `ui-review`                                              |
| -    | Storybook missing, needs configuring, or needs an upgrade       | `storybook-init`, `storybook-setup`, `storybook-upgrade` |
| -    | Design tokens, system documentation, handoff                    | `ui-design-system`                                       |

### Accessibility

| Situation                                            | Skill                                                      |
| ---------------------------------------------------- | ---------------------------------------------------------- |
| WCAG audit, keyboard and screen reader support       | `accessibility` (`.claude`)                                |
| Focused WCAG 2.2 AA review of changed UI, on request | `accessibility-review` (`.github`, manual)                 |
| Visual or layout inspection of a running UI          | `web-design-reviewer` (`.github`); `web-design-guidelines` |

### Testing

| Situation                                                       | Skill                                             |
| --------------------------------------------------------------- | ------------------------------------------------- |
| Vitest unit, coverage or Storybook `play()` tests               | `vitest` (project governance), per `using-a-team` |
| Raw Vitest API syntax when docs are unreachable                 | `vitest-api-snapshot`                             |
| Fixing a failing suite                                          | `test-fixing`, after `systematic-debugging`       |
| BDD feature work (Gherkin first, then implement)                | `playwright-bdd`                                  |
| Building or extending Playwright E2E suites                     | `playwright-e2e-builder`                          |
| Driving a real browser, screenshots, console and network checks | `playwright`; `webapp-testing` (`.github`)        |

`testing-patterns` is Jest-specific and does not apply to this repository.
`.claude/skills/playwright-bdd` and `.github/skills/playwright-bdd` share a
description; use the `.claude` copy.

### Refactoring and duplication

| Situation                                                     | Skill                                     |
| ------------------------------------------------------------- | ----------------------------------------- |
| Multi-file refactor (plan first, approval before editing)     | `refactor-plan`                           |
| Behaviour-preserving simplification of existing code          | `code-simplifier`; `refactor` (`.github`) |
| Copy-paste duplication found by jscpd (ENG-009)               | `dry-refactoring`                         |
| Moving, renaming or restructuring files and imports (ENG-004) | `import-refactor`                         |
| Reducing a named function's cognitive complexity              | `code-simplifier`                         |
| Formatter migration to Oxfmt                                  | `migrate-oxfmt`                           |

Apply the clean-code limits in
[clean-code-standards.md](../../.claude/skills/refactor-plan/references/clean-code-standards.md)
to every change, not only refactors.

### Review, security and quality gates

| Situation                                      | Skill                                                                  |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| Reviewing a diff or PR                         | `code-reviewer`, per `using-a-team`                                    |
| Bug hunt across local branch changes           | `find-bugs`                                                            |
| Acting on review feedback                      | `receiving-code-review`                                                |
| SonarQube findings or quality-gate remediation | `sonarqube-code-quality` (`.github`)                                   |
| Focused source-code security review            | `security-review` (`.agents/skills`)                                   |
| Secrets in code, CI or config                  | `secrets-management`; follow the AGENTS.md secrets protocol            |
| Threat modelling a feature or system           | `threat-model-analyst` (`.github`)                                     |
| PR readiness check                             | `finishing-a-development-branch`; `pre-pr-validation` (`.github`)      |
| Failing GitHub PR checks                       | `gh-fix-ci`                                                            |
| Workflow files, triggers, permissions          | `managing-github-actions`, per `using-a-team`                          |
| Dependabot configuration or update PRs         | `dependabot` (`.claude` or `.github`); `dependency-updater`            |
| Core Web Vitals or load performance            | `core-web-vitals`; `web-performance-optimization`; `performance-audit` |

### Planning, documentation and authoring

| Situation                                              | Skill                                                                             |
| ------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Spec to plan to execution                              | `writing-plans`, `executing-plans`, per `using-a-team`                            |
| Recording a decision                                   | `adr`, per `using-a-team`                                                         |
| Creating or editing instruction, prompt or agent files | `writing-skills`; `instruction-review-checklist` (`.github`); `agent-md-refactor` |
| Conventional commit messages                           | `commit-smart`                                                                    |
| Python scripts (`analysis/`, hooks; Python 3.14)       | `python-code-review`                                                              |
| Progressive web app and service-worker work            | `progressive-web-app`                                                             |

## Not applicable to this repository

Skills for other stacks or products are intentionally unrouted: `clerk-auth`,
`crewai-multi-agent`, `nuget-manager`, `microsoft-agent-framework`, the
`senior-*` role skills, and the `breakdown-*` and `structured-autonomy-*`
planning skills. Use them only if the user names one.

## Maintenance

- Add a route here only after confirming the skill's `SKILL.md` exists and its
  `description` matches the situation.
- When a new mandatory skill is added, update `using-a-team` first; this file
  must not restate its table.
- Keep the AGENTS.md link to this file valid; renaming it breaks required task
  intake.
