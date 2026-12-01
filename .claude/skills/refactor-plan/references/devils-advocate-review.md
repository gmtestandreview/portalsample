# Mandatory Devil’s Advocate preflight

Use before presenting a plan for approval and repeat affected questions when a
material change invalidates the plan. Do not confuse checking a box with
evidence.

| Challenge                                | Evidence / decision                                                               |
| ---------------------------------------- | --------------------------------------------------------------------------------- |
| Is a refactor needed?                    | Root cause, measurable benefit, no-change and simpler alternative, cost/risk      |
| Is scope and authority explicit?         | User objective, exclusions, approval/waiver boundary and exceptions               |
| What assumptions are wrong or missing?   | Source evidence, unknowns and material clarification/blockers                     |
| Could hidden dependencies break?         | Importers/imports, contracts, shared consumers, tests, dependency order           |
| Could behaviour change?                  | Invariants, deliberate differences, characterisation and parity cases             |
| Is simplification real?                  | Baseline/target, overall complexity, coupling/indirection and metric-gaming check |
| Can tests be false positive?             | Observable assertions, failure cases, negative controls where feasible            |
| Can acceptance be measured?              | Requirement/task/test/metric traceability and actual available commands           |
| Could lifecycle or side effects regress? | Applicability, repeated calls, cleanup, mutation, concurrency/error cases         |
| Is baseline fresh?                       | Revision, worktree, fingerprint, drift policy                                     |
| Can failures be safely recovered?        | Scoped checkpoint, rollback trigger, permissions, verification                    |
| Is output complete and honest?           | Five artifacts, pending vs executed evidence, residual risks                      |

Record finding ID, evidence, severity (critical/high/medium/low), affected task,
mitigation, owner/decision required and disposition. Resolve safety-critical,
high-risk or essential-evidence blockers before affected execution. A known high
risk with effective mitigation can proceed only when authorised and acceptance
remains falsifiable; never accept an unresolved blocker as a minor residual
risk.
