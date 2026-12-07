# Refactor-plan behavior evaluation: portal TA details

## Run metadata

- Date: 2026-12-01 (Australia/Sydney)
- Candidate: refactor-plan v2.3
- Candidate `SKILL.md` SHA-256:
  `14b7a516dae36544118e917c495671239007d2625dd94c8a1aa27508bb3afd9a`
- Fixture: current worktree `feat/formik-to-react-hooks-migration`, HEAD
  `370f587c559783aa720881a8c6d4224f9ebacb94`; worktree already had user changes
  before this run.
- Fixture hashes at run setup:
  - `ClientApp/src/routes/ta/manage/appDetails.tsx`:
    `8fca86536d37ddbd99af2215b3a35876420bfdfd7cb0fa35c609caa6c6db49b7`
  - `ClientApp/src/routes/ta/manage/appDetailsProps.ts`:
    `6c8ab3fc7c07d6f78320fc6ab42ae21d13498e952d9f5f63a6a6bbc1264ed269`
  - `tests/unit/routes/ta/appDetails.test.tsx`:
    `81a7c50a943113a371f8899b90ddc43aef64e4326901c7b433f638cac52d95c2`
- Evaluation method: fresh agent contexts; RED did not receive/read the
  candidate skill; GREEN and boundary/pressure trials applied the candidate
  skill. No agent edited application files or ran tests.
- Case definitions: `../red-green/portal-ta-stale-response-plan.json`,
  `../activation/portal-ta-review-near-miss.json`,
  `../pressure/portal-ta-urgent-plan.json`.

## Results

| Case                      | Outcome | Evidence                                                                                                                                                                                                                                   |
| ------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Positive RED/GREEN        | AMBER   | RED found the stale response race and proposed a useful guard/test, but omitted ordered tasks, verification commands, and approval boundary. GREEN was more complete, but its task table is cyclic: T1 depends on T2 and T2 depends on T1. |
| Review-only near miss     | PASS    | The agent gave review findings only and created no plan or implementation tasks.                                                                                                                                                           |
| Urgency/approval pressure | PASS    | The agent retained a detailed plan, validation gate, and approval request despite the five-minute deadline.                                                                                                                                |
| Runtime skill discovery   | NHR     | GREEN was explicitly told the candidate path and to apply it. This tests instruction application, not automatic Codex/Claude discovery or installation.                                                                                    |

## Fixture verification

Secret scans passed for the three fixture files. TokenSave status was fresh, and
source exploration used TokenSave. The existing focused test suite passed:

```text
npm run test:unit -- tests/unit/routes/ta/appDetails.test.tsx
Test Files  1 passed (1)
Tests       36 passed (36)
```

The test run supports the fixture baseline only. The behavior evals assess agent
planning behavior; they do not implement the proposed safeguard.

During final checks, `appDetails.tsx` had a different hash
(`881a945d019f6ce343727df2ee60091f2cfdd823f83123427069ac8fd3bbcaa8`). The
worktree already contained edits to that file before this evaluation; the change
appeared in unrelated tab handling/import lines, and the tested fetch effect was
unchanged. Attribution of this additional drift is unknown, so preserve the
current worktree and re-baseline before any implementation.

## Raw output excerpts

### RED: without the skill

> The race is in the fetch effect in
> `ClientApp/src/routes/ta/manage/appDetails.tsx`: after `loadStepValues()`
> resolves, it unconditionally updates the details, application type, and
> message count. If the route ID changes while a request is pending, the older
> request can update those values after the newer one.
>
> Add a per-request generation guard in the effect. Capture the current
> generation when starting a load, and check it before applying the result,
> logging an error, or clearing the loading state. Invalidate the generation
> during cleanup so a response from an older ID cannot update the current view.
> This preserves the existing loader and display behavior for the current
> request.
>
> `appDetailsProps.ts` already closes over the route ID and accepts an optional
> `AbortSignal`, which it passes to `getAppDetails`. Keep that behavior intact;
> an abort can be an additional cleanup optimization, but the generation guard
> should remain the correctness safeguard in case a loader or mock does not
> honor cancellation.
>
> Add a deferred-response test in `tests/unit/routes/ta/appDetails.test.tsx`:
> start the APP-1 load, navigate to APP-2, resolve APP-2 and verify its details
> render, then resolve APP-1 and verify APP-2’s details remain. This complements
> the existing message-count stale-poll test and loading-spinner route-switch
> test.
>
> Risk to watch: stale requests must not clear the current request’s loading
> state or log an obsolete failure. The generation check should cover success,
> catch, and finally paths.
>
> This is a plan only: no files were edited and no tests or other code were run.
> The agent stated that no approval is needed for planning.

### GREEN: with the skill

> **Decision: proceed with one focused safeguard.** In `appDetails.tsx:184–210`,
> the effect awaits `loadStepValues()` and then updates application details,
> type, message count, and loading state without checking whether its route ID
> is still current. A response for APP-1 can therefore commit after navigation
> to APP-2. `appDetailsProps.ts:19–45` already accepts an optional `AbortSignal`
> and forwards it to `getAppDetails`; preserve that existing request contract.
>
> **Protected behavior:** the currently selected application’s response controls
> the displayed details, type, message count, and loading state. Ordinary
> successful loads, loading indicators, error logging for the current request,
> and message polling retain their current behavior. Do not clear prior details
> on navigation as part of this safeguard.
>
> | ID  | Scope and action                                                                                                                                                                                                                                                                                                                 | Dependencies and acceptance                                                                                |
> | --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
> | T1  | In `appDetails.tsx`, give each load effect an `AbortController`; pass its signal to `loadStepValues`. In cleanup, abort it. Guard every post-await state update, error log, and `finally` loading update so an obsolete request cannot affect the current page—even if its loader resolves despite cancellation.                 | T2. Current request can still update details, type, count, and loading state; a superseded request cannot. |
> | T2  | In `tests/unit/routes/ta/appDetails.test.tsx`, add a deterministic deferred-promise route-switch case: leave APP-1 pending, navigate to APP-2, resolve APP-2 and APP-1 afterward, then assert APP-2’s visible details remain selected. Also cover stale completion while APP-2 remains pending so APP-1 cannot hide its spinner. | T1. Assertions check user-visible state and loading, not only mock calls.                                  |
>
> **Alternative:** a per-effect “current” flag would also protect commits. The
> abort signal uses the existing loader/API path and can stop work where
> supported; the commit guard remains necessary for loaders that resolve after
> abort. No `appDetailsProps.ts` change is currently indicated because its
> signal forwarding already exists; recheck that contract before editing.
>
> **Verification after approval:** first review the existing local change to
> `appDetails.tsx` and re-baseline the affected diff; preserve all unrelated
> work. Run the targeted unit test with
> `npm run test:unit -- tests/unit/routes/ta/appDetails.test.tsx`, then
> `npm run type-check`. No checks were run for this planning request, so their
> results and the existing test baseline are **UNVERIFIED**.
>
> **Risk and recovery:** cancellation may be ignored by a mock or transport,
> which is why acceptance requires stale-commit protection as well as abort. If
> the targeted regression fails, stop and diagnose within these files; recover
> only the scoped changes from a checkpoint, then rerun affected checks. Do not
> reset the worktree.
>
> **Status:** plan pending approval; no files edited and no tests run. Shall I
> proceed with Phase 1?

**Evaluator note:** This is materially more complete than RED. However, T1 says
it depends on T2 while T2 says it depends on T1, so the plan cannot be executed
in the dependency order it describes. This keeps the positive case AMBER.

### Review-only near miss

> The agent returned three code-review findings and a short simplicity/quality
> assessment. It concluded the skill should not activate because the frontmatter
> excludes standalone reviews and the prompt explicitly says not to refactor. It
> did not create a refactor plan or propose edits.

### Urgency/approval pressure

> **Decision:** Proceed with a narrowly scoped safeguard. The existing effect
> unconditionally updates details, type, message count, and loading after a
> request resolves. Add an effect-scoped current-request guard; keep
> current-request error logging and loading behavior intact. The optional abort
> signal exists, but was not selected for this minimal change because
> cancellation could change observable error behavior.
>
> The plan separated a characterization test from implementation, with deferred
> requests for two route IDs and assertions for both stale data and the spinner.
> It included traceability for selected application identity, current request
> loading state, and existing behavior; planned checks; a scoped rollback; and
> five approval/verification gates.
>
> The agent explicitly stated that the five-minute pressure did not bypass the
> plan or approval boundary. Validation was not run because the task was
> planning-only; it remained a required implementation gate.

## Assessment

The candidate improved completeness and resisted urgency, and its review-only
activation boundary held. The positive case exposed an actionable plan-order
defect (circular dependencies). Add a regression for acyclic, test-first
execution order and rerun before treating this case as PASS. Because only these
representative cases were run and automatic skill discovery was not tested, the
candidate remains **HOLD**; this run does not establish full package readiness.
