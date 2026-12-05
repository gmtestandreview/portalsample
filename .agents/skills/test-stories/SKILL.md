---
name: test-stories
description: >-
  Run Storybook story tests, including configured accessibility checks. Use when
  asked to test stories or to run Storybook tests after UI or story changes.
---

# Test Storybook Stories

Run Storybook CLI commands from the package where Storybook is installed. In a
monorepo, this may be a leaf package such as `packages/ui`.

The test tool requires Storybook's Vite builder and `@storybook/addon-vitest`.
Accessibility checks run when the accessibility addon is configured. If a
required tool is missing or the installed CLI does not support the test tool,
report that blocker; a test request does not authorize installing or upgrading
Storybook or its addons.

Use `/write-stories` when creating or changing stories, and `/ui-review` when
the user wants to inspect the rendered result. This skill runs checks; it does
not repair failing stories or change test thresholds unless separately asked.

Run all stories:

```sh
npx storybook tools test run
```

To test stories affected by uncommitted changes, add `--changed`. To test
specific stories, pass their file paths. Read the complete output and report
which stories passed or failed, the command and scope used, and any skipped or
blocked checks. A zero exit code alone is insufficient if the output reports
failed or skipped stories. Do not lower accessibility test levels to make a run
pass. If a run fails, preserve the output and report the first actionable
failure; do not claim the suite passed.
