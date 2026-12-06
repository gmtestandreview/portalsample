---
name: storybook-setup
description: >-
  Use when Storybook is already installed and the user asks to configure it for
  the project, including its preview and initial component stories. If absent,
  use storybook-init; for one component's stories, use write-stories.
---

# Set Up Storybook

Configure an existing Storybook installation so project components render with
the right providers, styles, assets, mocks, and representative stories. Do not
initialize a second Storybook.

## Check prerequisites

1. Find the package that owns the Storybook dependency and configuration. Check
   hidden `.storybook/` directories and the package manifest.
2. This setup skill requires Storybook 11 or later, a Vite builder, and a
   supported framework. If Storybook is missing, use storybook-init and then
   return here. If it is older, explain that storybook-upgrade is needed and ask
   for explicit approval before changing the version. Pause the upgrade until
   approval arrives; after approval, use storybook-upgrade and return here. If
   the framework or builder is unsupported, stop and report the limitation
   instead of inventing configuration.

## Follow installed guidance

From the owning package, run `npx storybook skills setup` in its own command and
read the complete output. Follow the printed project-specific instructions; they
are the current authority for framework, renderer, language, package manager,
and supported setup steps. Preserve repository policy and existing user changes.
Surface conflicts rather than silently overriding either.

The setup should study the app entry, providers, global styles, data fetching,
portals, and theme behavior, then configure preview decorators and assets
accordingly. Add portal roots only when used, network mocks only when stories
need requests, and date mocking only when a story depends on the current date.
Add a theme switch only when the app has theme switching; map existing
background variables without adding an unnecessary dependency.

Keep existing components, configuration, and stories; add to them rather than
deleting or rewriting them. Follow the generated guidance for initial story
count and coverage, interaction play functions, and validation. Review any
generated `ai-generated` and `needs-work` tags: remove `ai-generated` after
review, and resolve or report `needs-work`. Ensure exactly one `CssCheck` story
exists across the new stories and that it asserts a concrete computed style. Run
the prescribed story tests as one initial batch, then run the type checker.

Report files changed, setup steps completed, checks and observed results, and
incomplete steps or blockers.
