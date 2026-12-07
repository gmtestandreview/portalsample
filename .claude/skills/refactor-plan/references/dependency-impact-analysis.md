# Dependency impact and baseline freshness

Use during discovery and before every affected edit. Inspect actual source,
repository conventions and available dependency tooling. Record search scope and
limitations; textual imports alone do not establish completeness.

| Pre-edit question         | Evidence to capture                                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Who depends on this file? | Imports, re-exports, callers, dynamic loading, DI, route/config registration, public exports, consumers and generated contracts where applicable |
| What does it depend on?   | Imports, types, service contracts, data/schema, effects, external or runtime dependencies                                                        |
| What tests cover it?      | Existing test paths/cases, fixtures, mocks, missing coverage and planned characterisation                                                        |
| Is it shared?             | Shared consumers, ownership, compatibility and required coordinated updates                                                                      |

Record file, operation, task ID, revision, evidence locators, affected dependent
files, decision and N/A rationale. New files require planned consumers; deleted
files require verified removal of references. Update all necessary dependent
files in the same authorised task. If required source/consumer evidence is
inaccessible, block the affected edit; do not infer absence. Recheck before each
edit, and again when dependencies change. A shared external consumer that cannot
be inspected needs compatible contract evidence or an explicit blocker.

## Freshness protocol

At discovery capture repository identity, revision/branch where available, dirty
worktree inventory and scoped file contents/digests (or equivalent host-provided
revision evidence), dependency/contract inventory and baseline check evidence.
Record the approved snapshot and expected changes per batch. At approval, before
execution and before each batch, compare current evidence with the last verified
snapshot plus authorised changes. Do not treat the agent's own recorded edits as
unexpected drift. Refresh the snapshot only after verifying the expected delta.

If unrelated changes do not affect the plan, preserve and record them. If
material changes affect dependencies, contracts, risk, test validity or
rollback, stop, re-investigate, refresh the baseline/plan, re-run affected
checks and obtain renewed approval for material changes. If reliable comparison
is impossible, mark affected work BLOCKED. Never reset a dirty worktree to
manufacture a clean baseline.
