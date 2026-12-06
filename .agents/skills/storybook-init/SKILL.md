---
name: storybook-init
description: >-
  Use when the user asks to add Storybook to a package that has neither a
  Storybook dependency nor a .storybook configuration. For an existing install,
  use storybook-setup.
---

# Initialize Storybook

Use this skill only for an explicit request to add Storybook. First check the
correct package root, including hidden directories. If that package already has
a Storybook dependency or `.storybook/` configuration, route to storybook-setup
rather than creating another installation.

Use the package manager declared by the package manifest and lockfile. Run its
equivalent of `create storybook@latest` from the target package root and follow
the initializer's complete output. Do not substitute a different package
manager, use `--skip-install`, or invent flags. If the initializer cannot run or
the installed version is below 11, stop and report the blocker; ask before any
upgrade.

Preserve existing files and inspect the initializer's complete output. Keep the
Storybook agent skills and `skills-lock.json` it creates. Then use
storybook-setup to configure project-specific providers, styles, mocks, and
stories.

Confirm the dependency and config exist, the installed version is 11 or later,
and the setup checks pass. Report files created, selected version, commands and
results, and any incomplete steps or blockers.
