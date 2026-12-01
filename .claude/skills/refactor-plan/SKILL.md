---
name: refactor-plan
description: >-
  Investigate, plan and safely execute multi-file refactors using clean-code
  principles, dependency analysis, complexity limits, behavioural parity and
  evidence-based verification gates. Use when asked to plan, sequence, scope or
  implement a multi-file refactor, including shared contracts, duplication,
  complexity or side effects. Present the plan before editing; require approval
  unless plan review is explicitly waived. Do not use for routine single-file
  edits, standalone code reviews or lint-only checks unless a multi-file
  refactor is requested.
metadata:
  version: '2.3'
---

# Refactor Plan

## 1. Scope and authority

Plan the smallest coherent, behaviour-preserving change. Follow safety,
permissions, explicit user requirements and mandatory repository rules; surface
conflicts, never silently weaken requirements. Planning is read-only: no edits,
installs, generated code or state-changing checks. An implementation request
alone does not waive plan approval. Even an explicit review waiver requires a
complete plan first and cannot bypass scope, safety, specific exception approval
or verification. Ask only for ambiguity materially affecting requirements,
contracts or safety; record minor assumptions. Missing essential evidence blocks
affected work. Routine features/bugs outside this skill proceed directly; when
they become multi-file refactors, apply these gates. Deliver working code after
authorisation, not tutorials.

## 2. Mandatory standards

Read [clean-code standards](references/clean-code-standards.md) at activation.
Apply SRP, DRY, KISS, YAGNI and scoped Boy Scout improvements; preserve
contracts, observable behaviour and error semantics unless explicitly authorised
otherwise. Use intent-revealing names, verb+noun functions, question-form
booleans and SCREAMING_SNAKE_CASE constants where compatible. Prefer guard
clauses, composition, colocation, one responsibility and one abstraction level;
avoid unexpected mutation, needless helpers/factories and obvious comments.

New/materially changed in-scope functions: max 20 nonblank, non-comment body
lines (prefer 5–10), 3 formal parameters (prefer 0–2), 2 control-flow nesting
levels. Read [quality measurement](references/quality-measurement.md) for
measurement definitions, before/target/actual evidence and system-level checks.
No artificial extraction, parameter objects or compressed formatting to game
metrics. Identify existing in-scope violations; specific exceptions require
measured reason, alternatives, impact, verification and explicit approval before
acceptance; mandatory repository rules cannot be waived here.

## 3. Phase 0 — investigate, decide and baseline (read-only)

- Inspect task, repository guidance, code, tests, config and docs; trace
  callers, dependencies, re-exports, shared ownership, contracts, state and
  hidden coupling.
- Record problem/root cause, benefits, cost/risk, alternatives (including no
  change), and decision: proceed, narrow, defer/no change, or blocked. Do not
  plan unnecessary changes. If no change/defer, report evidence and stop; if
  blocked, request essential evidence or authority.
- Inventory affected files/symbols, tests, fixtures, docs and configurations;
  distinguish facts from assumptions, deliberate differences and non-goals.
- Establish revision/worktree and scoped evidence fingerprint, existing quality
  measurements, behaviour invariants, acceptance gates and pre-existing
  failures. Discover real repository commands; run only authorised, available,
  non-mutating checks. Record results and unrun reasons; never invent commands
  or outcomes.
- Read [dependency impact](references/dependency-impact-analysis.md),
  [testing and verification](references/testing-and-verification.md) and
  [behavioural parity](references/behavioural-parity.md). Identify coverage
  gaps, risky behaviour requiring characterisation, affected contracts and
  applicable failure, boundary, side-effect, lifecycle and regression cases.

## 4. Plan and adversarial review (G1)

Read [atomic task contract](references/atomic-task-contract.md),
[Devil’s Advocate review](references/devils-advocate-review.md) and
[output templates](references/output-templates.md). Scale report detail to risk:
use a concise plan for a straightforward, low-risk refactor and the full five
artifacts when shared contracts, uncertain baselines, multiple phases or
behavioural risk need traceability. Combine sections only when requirement,
invariant, task, file, measure, test and command evidence remain linked. Before
approval, clearly separate established baseline evidence from planned work and
pending gates; never present planned results as observed.

- Each task has a unique ID, exact file/symbol, problem/root cause, action,
  alternative, principle, dependencies, preconditions, protected behaviour,
  baseline/target, tests, acceptance, rollback and status. Order a dependency
  DAG; collapse coupled changes into one atomic batch, resolve cycles or block.
- Default execution order: pre-change characterisation tests (after approval),
  contracts/types, implementation, callers/dependents, tests, cleanup. Plan
  risky characterisation before behavioural edits; adapt sequencing only with
  rationale and preserve valid contracts at each batch/phase boundary.
- Define evidence-backed before/target/actual measures, invariant-to-test and
  requirement-to-test mappings, applicable quality checks and acceptance.
- Specify checkpoints, rollback triggers, scoped recovery and recovery checks;
  preserve unrelated user changes and distinguish irreversible operations.
- Adversarially challenge necessity, hidden dependencies, false-positive tests,
  metrics gaming, assumptions, authority, baseline freshness, failure and
  rollback. Resolve blockers before requesting implementation approval; surface
  specific exception or authority decisions for the user. Record residual risks.

## 5. Approval (G2)

Present complete plan before editing; ask "Shall I proceed with Phase 1?" (or
first applicable phase). Stop unless explicit approval or review waiver covers
the planned work. A waiver never approves unspecified complexity exceptions or
new high-impact operations. Record scope, revision, decision and specific
exceptions. If a material discovery changes scope, contract, risk or rollback,
revise the plan and obtain renewed approval for changed work. Recheck baseline
freshness before implementation; do not proceed on stale authorisation.

## 6. Pre-edit dependency gate (G3)

Before each file creation, modification or deletion (including tests, config and
docs), check and record current upstream consumers, downstream
imports/contracts, relevant tests, and shared ownership/impact. Use justified
N/A only for absent relationships. Verify new consumers and removal of deleted
references. Missing required relationships block affected edits. Refresh after
dependency changes; update all impacted dependents in the same authorised task
and coherent batch. Recheck revision/worktree, file/contract fingerprints and
expected changes before each batch; unexpected material drift blocks the
affected work until re-baselined and, if plan changes materially, reapproved. Do
not overwrite unrelated changes.

## 7. Authorised execution and verification (G4)

1. Establish scoped reversible checkpoints before risky edits. Run required
   baseline and characterisation checks; if missing, add approved tests and
   verify them against unchanged implementation before risky behavioural edits.
   If essential verification cannot be obtained, block the affected task.
2. Implement the smallest complete change in dependency order; apply standards
   and the pre-edit gate. Keep coupled changes together; update affected
   callers, tests and docs in the same task. Do not leave broken
   imports/contracts at a verification boundary or handoff.
3. Verify each atomic batch/phase using actual repository commands and
   assertions. Compare baseline/target/actual, parity cases and traceability.
   Stop on unexpected failure, missing required evidence, stale scope or
   dependency breakage. Fix within authority or perform targeted recovery and
   verify; never destructive resets or unrelated overwrites. Escalate when
   recovery is unsafe/unavailable.
4. Review test quality (assert observable results, errors and side effects;
   avoid tautologies and mocks that conceal the behaviour). Where relevant test
   repeated execution, races, stale responses, lifecycle cleanup and failure
   semantics. Never weaken tests, coverage thresholds, lint/type rules or
   acceptance to pass.
5. Record actual commands, exit status, result, revision and evidence locator in
   the report; unrun checks remain unverified. Update measurement and parity
   registers, assess overall complexity/coupling/indirection, and recheck
   dependent updates and approved exceptions.

## 8. Final acceptance (G5)

Run final applicable checks from the actual repository. For each question record
PASS/FAIL/UNVERIFIED/N/A with evidence (N/A requires genuine inapplicability).

| Mandatory self-check | Acceptance                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| Goal met?            | All approved requirements, measures and acceptance criteria met; no scope creep.                      |
| Files edited?        | Necessary files and dependent updates present; imports/contracts intact.                              |
| Code works?          | Relevant unit/integration/regression tests and required build pass; parity established.               |
| No errors?           | Zero required lint, TypeScript/type-check and test failures; all stricter repository gates met.       |
| Nothing forgotten?   | Normal/boundary/error cases; final diff, effects, complexity, exceptions and residual risks reviewed. |

Fix failures within scope and rerun affected gates. An unrelated failing
mandatory baseline, denied permission or unavailable check is not PASS and does
not grant scope expansion. Complete the applicable report sections and evidence
register; use all five artifacts when full traceability is needed. `COMPLETE`
only if all mandatory gates pass, required exceptions approved, all required
evidence fresh and no unresolved blockers. `PARTIAL` for unfinished work without
a blocking gate; `BLOCKED` for failed/unverified mandatory gates, missing
authority or unresolved material risk. A justified no-change decision is
reported as `NO CHANGE` only when no implementation is warranted; not a way to
hide blocked work. Report next action for incomplete work.

## 9. Skill maintenance (not part of ordinary repository refactors)

Only when reviewing, changing or validating this skill itself, use the case sets
in `evals/` described by [the evaluation guide](evals/README.md). Freeze
candidate and fixtures; run isolated without-skill and with-skill trials,
activation, pressure and regression checks on the target host. Definitions are
not executable evidence; unavailable host evidence blocks deployment approval.
