---
name: storybook-upgrade
description: >-
  Use when Storybook is already installed and the user asks to upgrade it, or
  when storybook-setup determines an upgrade is required. Do not use to install
  Storybook or to upgrade it during unrelated work.
---

# Upgrade Storybook

Upgrade only when the user explicitly requests an upgrade or separately approves
the version change. A setup request alone does not authorize changing Storybook
versions. For installation use storybook-init. Run commands from the package
that owns the Storybook dependency.

## Establish the migration path

Before editing files or dependencies, inspect the installed version, package
manager, current Storybook configuration, applicable repository rules, and
working-tree changes. Preserve unrelated user work.

Read the current official upgrade guide completely:
<https://storybook.js.org/docs/releases/upgrading.md> Use its required
major-version sequence, prerequisites, commands, and migration notes as the
source of truth. If migrating to Storybook 11, also read the version 11
migration guide and all linked notes relevant to the current framework:
<https://storybook.js.org/docs/releases/migration-guide> If the official guide
does not cover the target, stop and report the gap; do not guess migration
steps.

Upgrade through each required major version in order. Do not skip migrations or
use `create storybook` for an existing installation. Check each intermediate
version's documented runtime and framework prerequisites. If one is unmet, stop
and report the exact blocker. Preserve Storybook's generated agent skills and
`skills-lock.json` unless the official guide says otherwise.

## Verify

After migration, confirm the installed version and run the official doctor plus
every check required by the migration guide and repository. A successful command
alone does not prove the upgraded Storybook builds or runs.

Report starting and ending versions, migrations run, changed files and
dependencies, commands and observed results, and remaining blockers.
