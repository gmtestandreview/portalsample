---
name: write-stories
description: >-
  Use when creating or changing a component or Storybook story and you need
  project-conforming story states, imports, play functions, or mocks.
---

# Write Storybook Stories

Storybook 11 or later must be installed. Run Storybook CLI commands from the
package where Storybook is installed. If Storybook is missing or older than 11,
stop and report the blocker; this task does not authorize installation or
upgrade. For questions about existing components, props, or examples, use
`/component-docs` before reading source or editing UI. For a rendered review,
use `/ui-review`; for testing, use `/test-stories`.

Before writing a component or story, run `npx storybook skills write-stories` in
its own command and read the complete output. Follow its project-specific rules
for story format, states, imports, interactions, and mocks. Treat that output as
the current source of truth; do not guess project conventions. Use documented
component APIs, preserve existing conventions and behavior, and keep the change
within the requested scope. If the generated instructions conflict with the
request or repository policy, stop at the conflict and report it.

Before finishing, confirm every changed component has the required stories,
states, and interactions from the generated instructions. Run the prescribed
Storybook story checks when the project provides them. Report changed files,
checks and results, and any unverified states or blockers; do not claim a check
passed unless its output confirms it.
