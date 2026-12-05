---
name: storybook-upgrade
description: Use this skill when Storybook exists but needs an upgrade.
---

# Upgrade Storybook

Use this only when Storybook is already present and the requested work requires
an upgrade, or `/storybook-setup` routes here. Do not use it to install
Storybook; `/storybook-init` owns that path. Run commands from the package that
owns the Storybook dependency. An upgrade request authorizes the upgrade; a
different task does not. In setup flow, an explicit request to set up Storybook
also authorizes an upgrade needed to meet setup's supported version. Otherwise,
pause and ask before changing dependency versions.

Before changing files or dependencies, inspect the installed version, package
manager, current Storybook config, and working-tree changes. Preserve unrelated
user work. Read the current official upgrade guide completely:
<https://storybook.js.org/docs/releases/upgrading.md>. Follow the guide and its
version-specific migration notes as the command source of truth. If the live
guide does not cover the required target, use that version's official guide;
never rely on a summarized fetch as a complete procedure.

Upgrade through each required major version in order. Do not skip migration
steps or use `create storybook` for an existing installation. Check each
intermediate upgrade's documented runtime and framework prerequisites before
continuing. If prerequisites are unmet, stop and report the exact blocker rather
than forcing the upgrade. Keep files required by Storybook, including generated
agent skills and `skills-lock.json`, unless the official guide says otherwise.

After the final migration, verify the installed Storybook version and run the
official doctor plus the checks required by the migration guide and project.
Report the starting and ending versions, migrations run, files/dependencies
changed, checks and results, and any remaining blockers. A command succeeding
does not establish that the upgraded Storybook builds or runs correctly.
