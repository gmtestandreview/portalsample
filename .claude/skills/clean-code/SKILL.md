---
name: clean-code
description: >
  Apply practical code-quality guidance when writing, changing, or reviewing
  code, especially for naming, function and module design, duplication,
  complexity, comments, and implementation scope.
metadata:
  version: "2.1"
---

# Clean Code

Use these guidelines to keep changes clear, maintainable, and proportionate to
the task. Follow the user's requirements and the repository's documented
conventions first; apply these defaults where they fit.

## Design

- Make the smallest coherent change that meets the stated requirements.
- Prefer straightforward code over speculative abstractions, unused options, or
  premature generalization.
- Keep each function and module focused. Split code when doing so clarifies
  responsibilities, isolates change, or makes behavior easier to verify; do
  not enforce arbitrary line or argument limits.
- Reuse established project patterns. Avoid duplication when the shared
  behavior is stable and an abstraction makes future changes clearer.
- Preserve existing behavior unless the task calls for changing it.
- Make side effects and mutation explicit. Avoid unexpected changes to caller
  data or shared state.

## Names and comments

- Choose names that communicate purpose and follow the language and project
  conventions. Use descriptive boolean names such as `isActive` or
  `canEdit` when they improve clarity.
- Write comments for intent, constraints, or non-obvious decisions. Remove
  comments that only restate what the code already makes clear.
- Use named constants for values whose meaning or reuse is not obvious; keep
  simple, self-explanatory values inline.

## Working method

1. Read the task and relevant repository guidance. Inspect nearby code and
   conventions before choosing an implementation.
2. When changing an interface or shared behavior, inspect relevant callers,
   dependents, and existing tests or checks. Update affected code as needed.
3. Implement the smallest complete change. Avoid unrelated cleanup unless it
   directly reduces risk or is needed to keep the change consistent.
4. Run only relevant checks that are available and permitted by the user and
   repository instructions. Do not invent script paths or assume tools are
   installed. If a check cannot or should not be run, report that clearly.
5. Review the final diff for correctness, unnecessary complexity, and missed
   dependent changes. Summarize the result and the verification actually done.

Resolve uncertainty from the task, repository, and available evidence first.
Ask the user only when an unresolved ambiguity could materially change the
implementation; otherwise proceed with a reasonable assumption and state it
when useful.
