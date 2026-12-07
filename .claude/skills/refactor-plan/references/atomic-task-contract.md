# Atomic task contract

Use when creating or revising the plan. Every task (including tests, docs,
config, cleanup) uses this schema; group inseparable changes in one batch. Reuse
IDs in all reports instead of duplicating descriptions. Split tasks by
independently verifiable outcome, not arbitrary file count.

| Field                             | Required content                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------- |
| Task ID / title / priority        | Stable identifier, concise action, risk-based priority                           |
| File(s) and symbol(s) / operation | Exact paths, symbols, create/modify/delete                                       |
| Problem / evidence / root cause   | Observed issue, locator, cause or explicitly unknown hypothesis                  |
| Proposed action                   | Smallest complete change and why                                                 |
| Principle / rule                  | SRP/DRY/KISS/YAGNI/Boy Scout or other applicable requirement                     |
| Alternatives                      | Including no change or simpler alternative; rejection rationale                  |
| Upstream / downstream             | Consumers, contracts, imports, tests, shared ownership and affected updates      |
| Preconditions / batch             | Predecessor task IDs, approval, baseline, checkpoint, coupled task IDs           |
| Protected behaviour               | Invariant IDs, authorised changes, non-goals                                     |
| Baseline / target                 | Measurement IDs and intended change                                              |
| Tests / commands                  | Test and evidence IDs, actual discovered commands or unverified                  |
| Acceptance                        | Falsifiable criteria including dependency integrity and parity                   |
| Rollback                          | Checkpoint, trigger, exact scoped recovery approach, recovery verification       |
| Status                            | PENDING / IN PROGRESS / COMPLETE / BLOCKED; evidence IDs, reason and next action |

## Dependency and execution rules

Represent dependencies as edges from prerequisite to dependent; topologically
order batches, checking every predecessor exists. Missing or cyclic dependencies
are blocked until resolved. A genuine mutual dependency may be collapsed into
one coherent batch, with all external predecessors and verification gates
retained. Do not independently execute a task whose predecessor, approval,
pre-edit gate or evidence is missing. Use a batch boundary for coupled
interface/caller changes; never require an intentionally broken intermediate
revision to pass. At each boundary verify all affected contracts and record the
task results. If new files, risks or requirements materially change the plan,
stop and reapprove before editing.
