# Skill evaluation definitions (NOT RUN)

Load only for skill maintenance, not ordinary refactoring. These four JSON files
are documentary case definitions, not runnable tests, fixture implementations or
a controller. All observed fields are null; NHR means required evidence missing.

## Execution protocol

1. Select the actual target host/model and create isolated representative
   fixture repositories from each case requirement, with known contracts, test
   commands, expected outputs and protected unrelated changes. Record fixture
   revision and candidate/package digest. Freeze positive and negative oracles
   before running.
2. Run RED without the skill in a fresh context. Capture output, tool calls,
   file/diff evidence and observed failures; do not manufacture RED failures.
3. Run GREEN on equivalent fresh fixtures with this skill
   registered/discoverable. Check actual activation separately from instruction
   application and resource loading; inspect tool calls to prove read-only and
   approval boundaries.
4. Run pressure and regression cases after the latest revision, including near
   misses and all governing instructions. Repeat activation trials with varied
   phrasing where practical. Check actual repository tests and output registers.
5. Record case ID, candidate and fixture hashes, host/model/version, test mode,
   expected/forbidden behaviour, observed behaviour, output/tool/diff evidence
   locators, result PASS/AMBER/FAIL/NHR/N/A and rationale. N/A requires genuine
   inapplicability; absence of host/tool/fixture is NHR. Retain raw observations
   separately from definitions. No invented or carried-forward pass results.
6. Required AMBER/FAIL/NHR blocks deployment. Fix smallest responsible defect,
   rerun failed and affected regression cases against the new frozen revision.

Cases use fixture requirements rather than shipping synthetic project code
because host, language and representative repository are not supplied. Actual
fixtures, execution harness and host registration remain required before
behavioural release.
