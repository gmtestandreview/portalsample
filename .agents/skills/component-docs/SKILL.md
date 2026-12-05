---
name: component-docs
description: >-
  Use when users ask about a component's props, API, or usage, or before
  changing UI to find existing components and their documented props and
  examples.
---

# Component Documentation

When Storybook 11 or later is installed, run CLI commands from its package.
Before answering props or usage questions, reading component source, or editing
UI, run `npx storybook skills component-docs` in its own command and read the
complete output. Follow its project-specific instructions for listing components
and inspecting relevant docs and stories. Check every relevant component entry
and story the instructions identify; use the exact IDs and arguments returned by
the CLI, not guessed names. Treat these docs and examples as the supported API
evidence and cite the relevant component or story in the answer when possible.

If Storybook is missing or older than 11, skip the CLI and use component source
as a fallback; upgrade only with the user's explicit approval. Do not describe
source-only findings as documented API guarantees. Use only supported props and
examples found in project evidence; do not infer support from names or other
libraries. Keep source inspection focused on the requested API and preserve
existing behavior when editing UI. If the available docs and source do not
answer a question, say what could not be verified and ask the user rather than
guessing. Report the docs or source evidence used and any limitation.
