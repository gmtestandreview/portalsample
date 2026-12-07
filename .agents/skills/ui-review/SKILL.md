---
name: ui-review
description: >-
  Use when a user asks to see, browse, or review rendered Storybook components,
  stories, or states, or accepts the project's offer to review a visible UI
  change. This is a rendered UI review, not a code or pull-request review.
---

# Review UI in Storybook

Create a rendered Storybook review only for a direct user request, an accepted
review offer, or an explicit project instruction. Do not create one
automatically after a visible change. For API questions use component-docs; for
code or pull-request review use the relevant code-review workflow.

## Prepare the review

1. Confirm Storybook 11 or later and an agent connection through Storybook
   skills or its MCP server. If unavailable, report the blocker; do not install
   or upgrade Storybook for a review.
2. Run `npx storybook skills ui-review` from the package that owns Storybook in
   its own command. Read the complete output and follow its current
   instructions. Do not guess story IDs or command arguments.
3. Run the generated story-discovery command after the last relevant edit and
   before each review. Use only story IDs it returns. If a changed file has no
   story in the results, follow the generated instructions for finding stories
   by component. If no story exists, report that or create one only when
   requested.
4. Run review creation and follow its server instructions. Do not probe a URL
   first: start the project server only if the command reports that none is
   running, never start a second server, and leave it running when finished.
5. For a change review, group relevant stories from the changed component toward
   the forms or pages that use it. Use two to five collections when appropriate
   (one is enough for a single affected component), include every story created
   for the change, and list all changed files. A review is curated, not a
   complete inventory of affected stories. For a request to see specific
   components or states, review those without changing files.
6. Inspect the rendered review. If server startup or rendering fails, report it
   and do not claim the UI was reviewed. If files change after review creation,
   treat it as stale and recreate it when requested.

Do not change application files during a review unless the user separately asks
for a fix. Report the reviewed groups/states and observed visual or runtime
issues. End with the three lines printed by review creation, unchanged, and put
nothing after them. Do not repeat the review link elsewhere.
