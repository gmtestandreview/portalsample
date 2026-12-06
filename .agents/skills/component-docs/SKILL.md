---
name: component-docs
description: >-
  Use when a user asks about a component's props, API, or usage, or before a UI
  change to find reusable project components and their documented examples.
---

# Component Documentation

Use Storybook documentation as the first source for supported component APIs.
This skill covers component lookup and reuse, not authoring stories, running
tests, or rendering a review.

When Storybook 11 or later and its AI skills are available, run
`npx storybook skills component-docs` from the package that owns Storybook in
its own command. Read the complete output and follow its current CLI
instructions. For a UI change, run the instructed docs listing before editing,
then inspect each listed component the change will use—including existing
components such as buttons—using only IDs from that listing. For API questions,
inspect each requested component. Use the documented descriptions, prop types,
docs pages, and relevant story examples; never guess IDs. Prefer this evidence
over source code or `node_modules`; inspect source only when Storybook does not
document what the request needs. If Storybook composition is configured,
relevant composed Storybooks may also document reusable components.

Use only documented props and attributes. For a choice between components,
compare their documented purpose, props, and usage examples. If the docs do not
show a suitable API, say so rather than inferring one. When answering, cite the
relevant component or story name/path when available.

If Storybook or its component manifest is unavailable, use focused source
inspection as a fallback and label the result as source evidence, not a
documented API guarantee. Do not upgrade Storybook without explicit approval.
Report the evidence used and any limitation.
