---
name: storybook-init
description:
  Use when adding Storybook to a project that has neither a `storybook`
  dependency nor a `.storybook/` configuration directory.
---

# Initialize Storybook

If the target package already has a `storybook` dependency or `.storybook/`
configuration, do not initialize another installation: switch to
`/storybook-setup`. Check the correct package root first, including hidden
directories. Use this skill only when the user asks to add or initialize
Storybook; do not infer permission to install it from an unrelated task.

1. Check the latest stable `create-storybook` release with
   `npm view create-storybook version`. If it is below 11.0, run
   `npm create storybook@next` inside your project's root directory to get the
   11.0 prerelease; otherwise run `npm create storybook@latest`. Add no flags
   such as `--skip-install`: it detects that an agent runs it, installs the
   dependencies and asks no questions. Keep the files it adds, such as the
   Storybook agent skills and `skills-lock.json`. Use the matching
   package-manager command with the same tag when appropriate. If the release
   check fails or the package manager cannot resolve the command, stop and
   report that error; do not guess a tag or force installation.
2. Preserve existing files and review the initializer's complete output. Invoke
   `/storybook-setup` to complete project-specific configuration. Confirm the
   dependency and config exist, the installed version meets the setup
   prerequisite, and the setup checks pass. Report created files, selected
   version, checks and results, and any blocker.
