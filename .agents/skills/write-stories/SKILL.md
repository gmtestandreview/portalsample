---
name: write-stories
description: >-
  Use when creating or changing a UI component or its Storybook stories, or when
  asked to add story coverage. For component API questions use component-docs;
  for story tests use test-stories; for a rendered review use ui-review.
---

# Write Storybook Stories

Use this skill for component/story authoring. Do not use it for component API
questions, standalone story-test runs, rendered reviews, Storybook setup, or
upgrades.

## Check project guidance

1. Work from the package that owns Storybook. Confirm Storybook 11 or later and
   that the installed framework supports the Storybook AI skills. If Storybook
   is missing, older, or unsupported, report the limitation and route to
   storybook-init, storybook-upgrade, or project conventions as appropriate; do
   not install or upgrade it as part of an unrelated task.
2. Before editing, run `npx storybook skills write-stories` from that package in
   its own command. Read the complete output and follow its current
   project-specific rules for format, imports, states, interactions, and mocks.
   Do not infer those rules from another project or version.
3. If generated guidance conflicts with the request or repository policy, stop
   at the conflict and report it.

## Author and check stories

- Follow the project's existing story format and file conventions. Extend an
  existing story file when that is the established pattern; do not rewrite
  unrelated stories.
- Add a story for each meaningful reachable state that helps users understand or
  exercise the component, such as applicable variants, loading, empty, error, or
  disabled states. Use realistic, supported props; do not create a combinatorial
  story for every prop combination.
- For interactive behavior, add a play function that performs the relevant user
  action and checks its visible result. Static variants do not need a play
  function.
- Never let a story call a real service. Use the project's configured MSW
  handlers for required network behavior. If MSW is not configured, add no
  dependency: write only stories that do not send requests and report which
  states need a network mock. A component that fetches during render has no
  story, including a loading story, until the request can be mocked safely.
- Use module mocks for other dependencies only as the generated guidance and
  project conventions require.

Before finishing, check that every changed component has the applicable stories
and interactions, then run the story checks required by the task and repository.
Report files, commands and observed results, plus any states that remain
unverified. Do not claim tests passed without inspecting their output.
