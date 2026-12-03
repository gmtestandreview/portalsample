---
name: storybook-setup
description:
  Use this skill when Storybook is already installed and the user wants it set
  up for the project, with a working `preview` file and stories for its real
  components. If Storybook is absent, use `/storybook-init`; to write or update
  one component's stories, use `/write-stories` instead.
---

# Set Up Storybook

Prerequisites:

1. Storybook is present when the relevant package manifest lists a `storybook`
   dependency or a `.storybook/` directory exists. Check hidden directories as
   well. If neither exists, switch to `/storybook-init`. If a config exists but
   its owning package is unclear, locate that package before running commands.
2. Storybook must be 11.0 or later. An 11.0 prerelease (`11.0.0-alpha.x`,
   `-beta.x` or `-rc.x`) or a canary build (`0.0.0-pr-*`) also counts. If it is
   older, or upgrade/repair is needed first, switch to `/storybook-upgrade` and
   come back here afterwards. A request to set up Storybook authorizes an
   upgrade needed for setup. For another task, do not upgrade without explicit
   approval. If setup's documented prerequisites or framework support are not
   met, stop and report the blocker instead of inventing a configuration.

Run `npx storybook skills setup` from the project root (or the Storybook package
in a monorepo).

Read its output in full, without `head` or `tail`: every step in it is required.
**Follow the printed Markdown precisely.** Do not substitute your own plan.

Preserve existing user changes and follow repository policy if generated
instructions conflict with it; surface the conflict rather than silently
overriding either. Confirm the printed setup steps completed and verify the
resulting configuration and stories using the checks the output specifies.
Report files changed, checks and results, and any incomplete steps or blockers.
