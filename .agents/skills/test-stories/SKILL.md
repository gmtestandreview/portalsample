---
name: test-stories
description: >-
  Use when asked to run Storybook story tests, including configured
  accessibility checks, or when the project's UI-change workflow requires those
  tests.
---

# Test Storybook Stories

Run this skill from the package that owns Storybook. In a monorepo, use the
relevant leaf package.

## Check support and choose scope

The Storybook test tool requires the Vite builder and `@storybook/addon-vitest`.
Accessibility checks also require the accessibility addon. Check the installed
config before running; if a required tool is missing or the CLI does not support
the command, report the blocker without installing or upgrading dependencies.

Use `/write-stories` to author stories and `/ui-review` for a rendered review.
This skill runs checks; it does not change test thresholds or repair failures
unless the user asks.

## Run and interpret

Run every story:

```sh
npx storybook tools test run
```

For stories affected by uncommitted changes, add `--changed`. For selected
stories, pass story-file paths; component source paths match no stories. Read
the full output, especially the result, failing stories, unhandled errors, and
accessibility violations. Report the command, scope, passed/failed stories, and
skipped or blocked checks. A zero exit code does not override reported failures
or skips. `--changed` can exit successfully when it selects no stories, which
means no tests ran.

When accessibility checks are configured, fix only issues caused by the current
change and report pre-existing findings. Ask before changing visual design for
findings such as low color contrast. Never change the accessibility test level
to make a run pass.
