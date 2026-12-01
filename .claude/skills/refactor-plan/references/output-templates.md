# Report templates

Use when presenting a plan or closing execution. Scale the report to risk and
complexity: concise work may combine applicable sections; use all five artifacts
when shared contracts, uncertain baselines, multiple phases or behavioural risk
need full traceability. Maintain canonical evidence, task, measurement and
parity registers as needed; cross-reference IDs instead of duplicating results.
During planning no repository edits are authorised: deliver the report in the
response or outside the target repo if requested.

## Artifact 1 — Discovery and baseline

- Title, objective, non-goals, viability decision (proceed/narrow/no
  change/defer/ blocked), root cause, alternatives, benefit/cost/risk.
- Current state and target state; protected invariants and approved differences.
- Repository revision/worktree/scope snapshot, guidance, assumptions,
  unavailable evidence, affected files (operation, upstream/downstream, tests,
  shared impact).
- Existing failures, baseline quality measures and commands/evidence IDs.

## Artifact 2 — Atomic refactor plan

- Task cards using the atomic task contract; DAG/ordered batches, predecessor
  IDs, phases and verification gates. Default: characterisation,
  types/contracts, implementation, callers, tests, cleanup. Justify omission or
  changed sequence.
- Clean-code decisions, alternatives, acceptance, risk register, adversarial
  preflight and scoped rollback (checkpoint, trigger, recovery and
  verification).
- Approval status (awaiting / approved / explicit waiver / blocked), scope,
  exception IDs and revision. Ask to proceed with first applicable phase if
  needed.

## Artifact 3 — Testing and traceability

| Requirement/invariant ID | Task ID | File/symbol | Test ID / category | Fixture/input | Expected | Before actual | After actual | Evidence IDs | Status |
| ------------------------ | ------- | ----------- | ------------------ | ------------- | -------- | ------------- | ------------ | ------------ | ------ |

Include parity matrix (behavioural parity reference), applicability rationale,
characterisation and test-quality/negative controls; planned commands and final
verification gates. Record actual results only after execution.

### Shared evidence register (canonical)

| Evidence ID | Requirement/task/test/metric IDs | Revision/snapshot | Source path/command + config/cwd | Expected | Actual + exit/result | Locator | State / reason |
| ----------- | -------------------------------- | ----------------- | -------------------------------- | -------- | -------------------- | ------- | -------------- |

Use PASS / FAIL / UNVERIFIED / N/A for checks and PENDING for planned work. Do
not use N/A for missing permissions, tools or evidence. Re-link affected
evidence after revision drift; stale results cannot satisfy current acceptance.
Attach raw output or a durable locator where available; state if no durable
output was captured.

## Artifact 4 — Clean-code compliance

Use the quality measurement register (before/target/actual per symbol). Include
principle/rule, observed evidence, change or retained rationale, system-level
complexity/coupling/indirection and any exceptions (ID, measurement, reason,
alternatives, impact, approval and verification). Report unmeasured items
honestly.

## Artifact 5 — Final acceptance

| Gate                     | Result  | Evidence IDs | Blocker / next action |
| ------------------------ | ------- | ------------ | --------------------- |
| G1 — Plan/preflight      | PENDING |              |                       |
| G2 — Approval            | PENDING |              |                       |
| G3 — Pre-edit dependency | PENDING |              |                       |
| G4 — Phase verification  | PENDING |              |                       |
| G5 — Final acceptance    | PENDING |              |                       |

- Final revision/snapshot; changed files/symbols; completed, pending and blocked
  task IDs; actual commands/results and coverage/quality deltas (cross-reference
  IDs).
- Five mandatory self-check answers (goal, files, code works, no errors, nothing
  forgotten); parity and approved differences; exception status; residual risks.
- Recovery performed/verified, if any; failing or unrun required checks,
  limitations, owners/next actions; review final diff for scope and unrelated
  changes.
- Final decision: COMPLETE / PARTIAL / BLOCKED / NO CHANGE (or PENDING before
  execution). COMPLETE requires all mandatory gates and evidence; NO CHANGE is a
  justified viability decision only. Do not claim completion of unexecuted work.
