# Behavioural parity

Use for protected invariants during planning, characterisation, phase checks and
final acceptance. Refactoring is behaviour-preserving except for explicitly
approved differences. Describe observable behaviour independently of
implementation.

| Invariant ID / requirement | Observable contract | Input/fixture/context | Before expected + observed | After expected + observed | Test/evidence IDs | Approved difference / result |
| -------------------------- | ------------------- | --------------------- | -------------------------- | ------------------------- | ----------------- | ---------------------------- |

Consider returned data, errors, ordering, defaults, state transitions, side
effects and counts, input mutation, persistence, API contracts,
user-visible/accessibility behaviour, lifecycle, timing and concurrency where
affected. Establish before observations with representative fixtures or existing
test evidence tied to the baseline. Reuse equivalent fixture and oracle after
implementation; normalise only irrelevant nondeterministic values using a
documented rule. For an intentional change, separately record the old/new
expected behaviour and approval, and verify unaffected invariants. No inference
of parity from green compilation or matching function names. If source or
observations are unavailable, state what is unknown; missing essential evidence
blocks the affected task. Incomplete equivalence evidence must not be
represented as a universal proof of parity.

Map every applicable requirement and invariant to one or more test IDs and every
required test to its expected outcome and actual result. Trace uncovered
requirements and unmapped failing tests to tasks; resolve before completion. For
lifecycle/effects include repeat calls, cleanup, ordering, error, stale response
and mutation assertions as appropriate. Capture failures as FAIL, absent
evidence as UNVERIFIED and genuine inapplicability with rationale. Approved
changes still require positive verification.
