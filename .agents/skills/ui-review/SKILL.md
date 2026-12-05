---
name: ui-review
description: >-
  Use when users want a rendered Storybook UI review, want to see or browse
  components, stories, or their states, or want to find stories affected by a UI
  change. This is for Storybook views, not code or pull-request reviews.
---

# Review UI in Storybook

Storybook 11 or later must be installed. Run CLI commands from the package where
Storybook is installed. If Storybook is missing or unsupported, report the
blocker and stop; a request for a UI review does not authorize installation or
upgrade. Use `/component-docs` to answer component API questions and code review
tools for code or pull-request review.

Run `npx storybook skills ui-review` in its own command and read the complete
output. Follow its project-specific instructions for finding stories, using the
dev server, and creating a review. It is the source of current command syntax
and server handling; do not guess story IDs or reconstruct command arguments.

Creating a review publishes a Storybook review. Do so when the user or project
instructions ask for a review, or when the user asks to see or browse
components, stories, or their states. For changes, follow the generated
instructions for finding stories after the final edit. Inspect the rendered
result and report what was reviewed, the stories or states included, and any
visual or runtime issues observed. If rendering or server startup fails, report
the failure and do not describe the UI as reviewed. Do not make code changes as
part of a review unless the user separately requests a fix.

After creating a review, end the final answer with the three lines printed by
`review create`, unchanged. Do not repeat the review link elsewhere in the
answer.
