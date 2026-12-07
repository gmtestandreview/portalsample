# Testing and verification

Use at planning, pre-change characterisation, phase gates and final acceptance.
This is repository verification, not skill-host evaluation.

1. Discover actual repository test, lint, type-check, build and quality
   commands; record scope, configuration, permission, dependencies and expected
   outcomes. Run only non-mutating authorised checks in planning. Missing
   mandatory evidence is UNVERIFIED, not a pass or N/A. Capture baseline
   failures and coverage limits.
2. Before risky behaviour/contract/lifecycle/shared-state changes, establish
   characterisation of existing observable behaviour. Reuse adequate existing
   tests; otherwise plan new tests and run them after approval against the
   unchanged implementation. Preserve normal/boundary/error paths and meaningful
   assertions. If a test exposes a pre-existing defect, document it and
   distinguish approved behaviour change from preservation; do not freeze a bug
   accidentally. Required baseline evidence unavailable -> block risky changes,
   not guess.
3. For each requirement and invariant map test IDs, fixture/precondition,
   inputs, expected observable outcome and command. Each task acceptance must
   link to evidence. Use the parity reference for before/after comparisons;
   specify authorised differences explicitly. Include relevant
   integration/contract tests.
4. Inspect test quality: assert outputs, error semantics, effects and state
   rather than implementation trivia. Reject tautologies, empty assertions,
   mocks that bypass the subject, tests that only assert a mock's setup, skipped
   required cases, and tests that pass on the wrong behaviour. Where safe and
   feasible, use a negative control (known incorrect input, isolated deliberate
   defect or mutation check) to show a critical assertion detects regression.
   Record actual evidence; never deliberately corrupt the user worktree to run a
   negative test.
5. Run targeted checks at each coherent batch/phase. On failure, stop
   progression, diagnose and fix within scope or recover from scoped checkpoint;
   verify recovery. Re-run affected checks after corrections or drift. Final
   checks cover the approved repository gate scope. Do not reduce thresholds or
   suppress failures.

## Applicability matrix

| Category                                                               | Required when                                                                  |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Existing behaviour, normal paths, regressions                          | Always for implementation                                                      |
| Boundaries, invalid inputs, error semantics                            | Such paths exist                                                               |
| Contract and integration                                               | Affected shared interfaces/dependencies                                        |
| Input mutation, side effects, state transitions                        | Applicable state/effects                                                       |
| Repeat execution, idempotence, side-effect counts                      | Repeated calls or effects may alter outcome                                    |
| Race, stale responses, cancellation, async failure                     | Async or concurrent flows affected                                             |
| Lifecycle, cleanup, render purity, effect dependencies, StrictMode     | Relevant UI/framework behaviour affected                                       |
| Accessibility                                                          | UI interactions, structure or accessible semantics affected                    |
| Performance/resource use                                               | Material performance/resource risk                                             |
| Lint, type-check (TypeScript where applicable), tests, build, coverage | Repository-required checks; zero required failures; retain stricter thresholds |

For each category record required/applicable decision and rationale. Test
fixture and assertions should detect the relevant failure mode; use
deterministic scheduling or controlled dependencies for concurrency where
practical. An unavailable required case blocks acceptance. Use N/A only when
genuinely inapplicable. Record exact command, working directory, revision,
relevant config, exit code/result and evidence locator. Separate tests planned,
executed, passed, failed and unverified.
