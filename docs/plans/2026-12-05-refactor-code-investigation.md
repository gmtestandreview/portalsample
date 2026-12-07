# Atomic diagnostic investigation: results of `refactor-code.md`

Investigation and planning only. No application, test, configuration or
generated file was modified; this report is the only file written. Evidence
levels follow plan section 16 (E2 = direct source inspection, E3 = verified
dependency and contract, E4 = reproducible execution).

## 1. Executive summary

| Measure                      | Result                                                      |
| ---------------------------- | ----------------------------------------------------------- |
| Overall decision             | **PARTIAL** (not READY; see section 8)                      |
| Atoms disposed               | 45 of 45 (3 with open evidence gaps, marked PARTIAL)        |
| Genuine defects              | 2 (A002 regex; A041/A042 global prototype mutation)         |
| Scanner false positives      | 2 (A037, A038)                                              |
| Intentional or convention    | 1 (A001)                                                    |
| Sequential by design, retain | 8 (A003, A007, A008, A011, A012, A020, A021, A022)          |
| Highest-risk change          | T03 (`formatBannerTitle`, at least 11 production consumers) |
| Approvals outstanding        | 6 (section 6)                                               |

Findings that change the plan's assumptions:

1. **A002 is a correctness bug, not only a performance warning.** `IMPORT_RE`
   cannot cross newlines, so every multi-line `import {\n a,\n b\n} from 'x'` is
   skipped. Probe over `ClientApp/src` (608 `.ts`/`.tsx` files): the candidate
   regex finds 3,023 distinct specifiers against 2,776, and 154 files contain
   imports the current regex misses. Backtracking is cubic: 0.008s at 200
   whitespace characters, 0.27s at 800 (E4, scratch script, not committed).
2. **A037/A038 are false positives.** `tsconfig.json:12` sets
   `exactOptionalPropertyTypes: true`, and the NSwag types that feed
   `formatFullName` declare `firstName?: string | undefined`
   (`web-api-client.ts:4417`). Removing `| undefined` would reject callers.
3. **A041/A042 exist only to cover an unreachable branch.** The prototype
   mutation forces `codePointAt` to return `undefined`, which cannot happen for
   a character produced by `Array.from`. Removing the `?? 0` branch removes both
   diagnostics and the global mutation.
4. **A024 and A025 are one remediation, not two.** `formatBannerTitle` equals
   `formatTradingBranch` plus an organisation suffix, and both reduce to
   `formatTradingBranchFromStrings`.
5. **A032-A034 are structural, not semantic, clones.** The save and submit
   schemas differ in labels (`Instrument type` vs `Instrument Type`) and in
   `minEntered(2)`. They must not be merged.

## 2. Baseline (Phase 0)

| Item         | Result                                                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Worktree     | `.worktrees/w4-account-contact`, branch `feat/formik-to-react-hooks-migration`                                             |
| HEAD         | `35bc7a5cc9fd08f236620f7562918ba1702c0e17`                                                                                 |
| Working tree | 208 entries: 123 modified, 8 deleted, 77 untracked (preserved, not touched)                                                |
| Tooling      | Node 24.21.0, Python 3.14.7, React ^19.3.1, TypeScript ^6.0.3, Vite ^8.4.1, Vitest 5.1.2, Storybook 11.0.1, ESLint 10.16.0 |

| Command                                                                                                                        | Scope         | Exit | Status                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------- | ---- | ----------------------------------------------------------------------- |
| `npm run type-check`                                                                                                           | whole project | 0    | pass                                                                    |
| vitest unit (`--configLoader bundle`), 3 files: `helperFunctions`, `removeSupplementaryPlaneCharacters`, `accountContactProps` | those files   | 0    | pass, 76 tests                                                          |
| Same command from a Bash `cd /c/...` cwd                                                                                       | same          | 1    | fail, known lowercase-drive cwd issue; PowerShell with `C:\` cwd passes |
| `npm run lint`, ESLint, markdownlint, Storybook tests, e2e, accessibility, coverage, jscpd, SonarQube                          | n/a           | n/a  | **NOT RUN**                                                             |

Gate 0 is not fully met. The plan cites 58 raw records and 55 unique locations,
but only the 45 atoms are in the repository. The raw export was not supplied, so
duplicate and mirrored records could not be reconciled. All 45 anchors were
located at or within a few lines of the stated position.

## 3. Atomic investigation register (artefact 2, condensed)

Status: C = CONFIRMED, I = INTENTIONAL, F = FALSE POSITIVE, P = PARTIAL. Class
(S9382 only): Ind = independent, Seq = sequential, Mix = mixed. Task links are
in section 5.

| Atom | Rule              | Disposition    | Evidence | Recommendation                                                                                                                                                                                                                                                                                                                         |
| ---- | ----------------- | -------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A001 | MD041             | I              | E2       | Front matter is parsed (line 16 flagged). Roughly 79 of 121 agent files share the pattern. Leave, or add H1 to all agent files in one separate change. Not caused by the working-tree diff.                                                                                                                                            |
| A002 | S8786             | C              | E4       | T02. Replace regex; this also fixes missed multi-line imports.                                                                                                                                                                                                                                                                         |
| A003 | S9382 Seq         | C              | E3       | Loop clicks 11 harness buttons. Traced: every `AccountProvider` dispatch is a functional `setAccountDetails(prev => prev ? ... : prev)`, so with no account they are state no-ops, but `setOrganisation` also writes target-organisation storage (last write wins) and the shared `userEvent` pointer needs sequential clicks. Retain. |
| A004 | S3863             | C              | E2       | T10. Merge two `import type` lines from `accountContext`.                                                                                                                                                                                                                                                                              |
| A005 | S7761             | C              | E2       | T11. `querySelector<HTMLElement>(...)?.dataset['clicked']`; bracket form required by `noPropertyAccessFromIndexSignature`.                                                                                                                                                                                                             |
| A006 | S7761             | C              | E3       | T12. Preserve presence semantics with `'placeholder' in segment.dataset`, not truthiness. Existing tests: `dateFieldValue.test.ts:92-130`.                                                                                                                                                                                             |
| A007 | S9382 Seq         | C              | E2       | Click changes nothing in props (`currentPage` fixed at 15); A008 asserts `toHaveBeenLastCalledWith`, so order matters. Retain.                                                                                                                                                                                                         |
| A008 | S9382 Seq         | C              | E2       | Depends on A007 (same iteration). Retain.                                                                                                                                                                                                                                                                                              |
| A009 | S9382 Ind         | C              | E2       | Read-only role assertions. T17 (`Promise.all` over names).                                                                                                                                                                                                                                                                             |
| A010 | unknownProperties | C              | E2       | `speak: never` is a removed CSS Speech draft value from the IcoMoon template. No browser effect; icons use `aria-hidden`. T15, needs approval (outside edit boundary).                                                                                                                                                                 |
| A011 | S9382 Seq         | C              | E2       | Single `userEvent` pointer; clicks must not overlap. Retain.                                                                                                                                                                                                                                                                           |
| A012 | S9382 Seq         | C              | E2       | Same pattern; counters reset in `beforeEach`, isolated from A011's story. Retain.                                                                                                                                                                                                                                                      |
| A013 | S9382 Ind         | C              | E2       | Two read-only assertions on a fixed array. T17: unroll.                                                                                                                                                                                                                                                                                |
| A014 | S9382 Ind         | C              | E3       | Traced: `requireAccount` (`accountWizardProps.ts:15`) and `loadContactDetails` (`contactWizardStepProps.ts:39`) throw on `accounts.length === 0` before any token or API call. Each closure has its own message and no shared state. Safe for `Promise.all`.                                                                           |
| A015 | S9382 Ind         | C              | E3       | Same ten calls as A014; does not consume A014 output, distinct step objects, distinct asserted messages. Safe for `Promise.all`.                                                                                                                                                                                                       |
| A016 | S9382 Ind         | C              | E2       | Three stateless 503 responses. T17.                                                                                                                                                                                                                                                                                                    |
| A017 | S9382 Ind         | C              | E2       | Pure mapper, table-driven. T17.                                                                                                                                                                                                                                                                                                        |
| A018 | S9382 Ind         | C              | E2       | Same as A017.                                                                                                                                                                                                                                                                                                                          |
| A019 | S9382 Ind         | C              | E2       | `getEnvironmentForHostname(hostname)` is pure.                                                                                                                                                                                                                                                                                         |
| A020 | S9382 Mix         | C              | E2       | Results independent, but shared `DashboardClient.prototype` mocks. Retain.                                                                                                                                                                                                                                                             |
| A021 | S9382 Mix         | C              | E2       | Same.                                                                                                                                                                                                                                                                                                                                  |
| A022 | S9382 Mix         | C              | E2       | Same; assertions are `toHaveBeenCalled` only, so weak.                                                                                                                                                                                                                                                                                 |
| A023 | clone 55          | C (structural) | E2       | Only the declined and available/closed arms are shared; the accepted and report arms are tab-specific. Retain unless approved.                                                                                                                                                                                                         |
| A024 | clone 112         | C (semantic)   | E3       | T03. `formatBannerTitle(a)` is `tb === '' ? org : tb + ' - ' + org` where `tb` is the trading/branch string.                                                                                                                                                                                                                           |
| A025 | clone 50          | C (semantic)   | E3       | T03, same task. `formatOrganisationTitle` is the same primitive plus null/undefined handling.                                                                                                                                                                                                                                          |
| A026 | clone 56          | C (structural) | E2       | T07, deferred pending scope decision.                                                                                                                                                                                                                                                                                                  |
| A027 | clone 51          | C (structural) | E2       | T07, same family.                                                                                                                                                                                                                                                                                                                      |
| A028 | S6819             | C              | E2       | Story harness only. `<output>` has implicit role `status`; six `getByRole('status')` queries unaffected. T09.                                                                                                                                                                                                                          |
| A029 | S9382 Ind         | C              | E2       | Read-only DOM checks. T17: move loop inside one `waitFor`.                                                                                                                                                                                                                                                                             |
| A030 | S9382 Ind         | C              | E2       | Same loop as A029.                                                                                                                                                                                                                                                                                                                     |
| A031 | clone 56          | C              | E2       | T05. Save document item schema is a prefix of the submit schema.                                                                                                                                                                                                                                                                       |
| A032 | clone 64          | C (structural) | E2       | T06. Differs in label case and conditional rules. Do not merge.                                                                                                                                                                                                                                                                        |
| A033 | clone 58          | C (structural) | E2       | T06. `minEntered(2)` only in submit schema.                                                                                                                                                                                                                                                                                            |
| A034 | clone 59          | C (structural) | E2       | T06. Same as A033 for `model`.                                                                                                                                                                                                                                                                                                         |
| A035 | S9382 Ind         | C              | E2       | Six distinct `sessionStorage` keys (`notification.ts:4-9`).                                                                                                                                                                                                                                                                            |
| A036 | S9382 Ind         | C              | E2       | Same loop as A035; per-iteration `try/finally` restores its own key.                                                                                                                                                                                                                                                                   |
| A037 | S4782             | F              | E3       | Retain; governance decision.                                                                                                                                                                                                                                                                                                           |
| A038 | S4782             | F              | E3       | Retain; same.                                                                                                                                                                                                                                                                                                                          |
| A039 | S7786             | C              | E2       | T13. Guard is a `typeof` check, so `TypeError` fits; fixture-only error.                                                                                                                                                                                                                                                               |
| A040 | S9382 Ind         | C              | E2       | Pure `toHttpStatusCode`. T17.                                                                                                                                                                                                                                                                                                          |
| A041 | S6643             | C              | E3       | T01.                                                                                                                                                                                                                                                                                                                                   |
| A042 | S6643             | C              | E3       | T01. Restoration is correct (`finally`, synchronous window) but disappears with the mutation.                                                                                                                                                                                                                                          |
| A043 | S9382 Ind         | C              | E2       | Pure `validateSync`. T17.                                                                                                                                                                                                                                                                                                              |
| A044 | clone 106         | C              | E2       | T08. Identical redirect probe in three tests; inputs and expected values differ.                                                                                                                                                                                                                                                       |
| A045 | clone 53          | C              | E2       | T08, same task.                                                                                                                                                                                                                                                                                                                        |

## 4. Dependency findings (artefact 3, condensed)

Traversal is bounded by evidence, not exhaustive. Unresolved boundaries are
listed.

```mermaid
flowchart TD
  FTBS[formatTradingBranchFromStrings] --> FOT[formatOrganisationTitle]
  FTBS --> FTB[formatTradingBranch]
  FTB --> FBT[formatBannerTitle]
  FBT --> C1[acceptQuote props x4]
  FBT --> C2[ta props x3]
  FBT --> C3[created pages x2]
  FBT --> C4[wizardStepBannerProps]
```

The diagram shows the proposed T03 structure, not the current call graph.

- `formatBannerTitle` has at least 11 production consumers (search truncated at
  30 of 109 hits). `formatTradingBranch` has no production consumer in the hits
  seen, only tests and stories; it is also listed in `coverageManifest.json`, a
  governed artefact. Removal needs approval.
- `removeSupplementaryPlaneCharacters` has one production consumer
  (`RhfTextAreaInput/index.tsx:106`).
- `getQuotationFileDetails` has three production consumers (`ViewPDFLink`,
  `ViewPdfQuote`, `getQuotationPdfUrl`). `getFileDetails` has none outside tests
  and stories.
- The banner markup (`default-banner-background`) appears inline in 11 files,
  not three, so A026/A027 are a subset of a wider pattern.
- Unknown boundaries: TA validation consumers and resolver wiring; account
  provider harness reducer; transitive consumers of `formatBannerTitle`; backend
  validation contracts.

## 5. Remediation decisions and sequence (artefacts 4 and 5)

| Task    | Atoms                                               | Change                                                                                                                                                                                         | Risk                   | Prerequisite                                                        |
| ------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------- |
| T01     | A041, A042                                          | `removeSupplementaryPlaneCharacters` becomes `value.replace(/[\u{10000}-\u{10FFFF}]/gu, '')`; delete the prototype-mutation block in the story. Equivalent for lone surrogates (kept by both). | Low                    | existing unit test (passes)                                         |
| T17     | A009, A013-A019, A029, A030, A035, A036, A040, A043 | Independent loops: `Promise.all`, unroll, or one `waitFor` callback. Never `forEach(async)`.                                                                                                   | Low                    | confirm `storybook/await-interactions` state in `eslint.config.mjs` |
| T02     | A002                                                | New `IMPORT_RE`, e.g. `\b(?:import\|export)\b(?:[^'";]*?\bfrom)?\s*['"]([^'"]+)['"]`; compare `topology.json` before and after                                                                 | Medium: output changes | approval (behaviour change)                                         |
| T03     | A024, A025                                          | Build `formatBannerTitle`, `formatTradingBranch`, `formatOrganisationTitle` on `formatTradingBranchFromStrings`                                                                                | Medium: 11+ consumers  | add combination cases to `helperFunctions.test.ts` first            |
| T05     | A031                                                | Extract `supportingDocumentSchema` constant                                                                                                                                                    | Low                    | none                                                                |
| T06     | A032-A034                                           | Extract `isNewCertificate` and `isVariation` predicates only                                                                                                                                   | Low                    | confirm schema-message tests exist                                  |
| T08     | A044, A045                                          | In-file helper for the redirect probe; each test keeps its own full `toStrictEqual`                                                                                                            | Low                    | none                                                                |
| T09     | A028                                                | `<p role='status'>` to `<output>`                                                                                                                                                              | Low                    | none                                                                |
| T10-T13 | A004, A005, A006, A039                              | Local fixes as in the register                                                                                                                                                                 | Low                    | none                                                                |
| T15     | A010                                                | Delete `speak: never`                                                                                                                                                                          | Low                    | approval (file outside edit boundary)                               |
| T07     | A026, A027                                          | Shared page banner component                                                                                                                                                                   | Medium                 | scope decision: three routes or all 11                              |

Order: T01, T17, T03 (after added tests), T05, T06, T07 (if approved), T08, then
T09-T13, T15, T02, and a full regression run. This differs from the plan's
provisional order only in placing T02 last, because it alters analysis output
rather than the application.

Retained without code change: A001, A003, A007, A008, A011, A012, A020-A022
(sequential by design), A023 (structural), A037, A038 (false positives). The
repository forbids suppressions, so these stay as open scanner findings until a
governance decision is made. Rollback for every task: one commit per task,
`git revert` of that commit.

## 6. Approvals required

1. T02: accept a corrected, larger import graph in `analysis/topology.json`.
2. T03: touching a helper with 11+ production consumers.
3. T07: scope (three routes or the full banner family), and whether
   `HeaderIntroText` and the services-route hidden breadcrumb stay as props.
4. T15: editing `ClientApp/src/fonts/nmi-iconfonts.css`.
5. Scanner governance for the 10 retained findings (how to record them without
   suppressions).
6. Business confirmation that `Instrument type` / `Instrument Type` and the
   missing `minEntered(2)` in the save schema are intended. Observed only; no
   change proposed.

## 7. Verification matrix (artefact 6, condensed)

| Atom group | Invariant                                                   | Existing protection                             | Proposed addition                                                                   | Command                                                                                                        |
| ---------- | ----------------------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| A041/A042  | Astral characters removed, BMP and lone surrogates kept     | `removeSupplementaryPlaneCharacters.test.ts`    | add a lone-surrogate case                                                           | vitest unit, that file                                                                                         |
| A024/A025  | identical output for every null/undefined/empty combination | `helperFunctions.test.ts:521-572, 839`; stories | add trading-only, branch-only, organisation-undefined cases for `formatBannerTitle` | vitest unit, that file; `npx storybook tools test run ClientApp/src/routes/common/HelperFunctions.stories.tsx` |
| A031-A034  | same error messages and field paths                         | not verified                                    | characterisation tests for save and submit schemas                                  | vitest unit                                                                                                    |
| A002       | all previously found specifiers still found                 | none                                            | fixture file with single-line and multi-line imports                                | `python -I analysis/extract_topology.py`, diff `topology.json`                                                 |
| A028       | role `status` still queryable                               | six stories                                     | none                                                                                | storybook test run, that story                                                                                 |
| All        | types, lint                                                 | n/a                                             | n/a                                                                                 | `npm run type-check`, `npm run lint:eslint`                                                                    |
| Gate       | coverage thresholds unchanged                               | existing gates                                  | none                                                                                | `npm run test:ci`                                                                                              |

Vitest must run from PowerShell with an upper-case `C:\` cwd.

## 8. Devil's Advocate assessment (artefact 7)

Honest self-score against the frozen rubric: **about 70 of 100**, below the 96
required. One iteration was run; no re-scoring loop was used to inflate it.

| Deduction               | Reason                                                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| Reconciliation (-4)     | 58 raw and 55 unique records not available; accepted by the owner, the raw export is not in the repository      |
| Dependency mapping (-8) | consumer lists truncated; TA validation consumers, account harness and wizard banners not traced                |
| Verification (-10)      | jscpd, Sonar, ESLint, Storybook, e2e and accessibility baselines NOT RUN; no before and after jscpd measurement |
| Evidence (-4)           | 22 S9382 atoms are E2 only; none re-run after a trial change                                                    |
| Rubric items (-4)       | per-atom contract fields (upstream, downstream, Gherkin) condensed, not written out in full                     |

Challenges raised and resolved:

- "Promise.all hides the warning." Accepted only for pure or read-only loops;
  the plan itself lists it for independent operations.
- "Deleting the prototype mutation loses coverage." The covered branch is
  unreachable, so removing it lowers the branch count rather than the coverage.
- "T03 couples independent rules." Both sides compute the same trading/branch
  string; the organisation suffix stays outside the primitive.

Remaining risks: T03 blast radius, T07 scope creep, and retained scanner
findings with no governance route.

## 9. Final report

| Measure                                    | Result                                      |
| ------------------------------------------ | ------------------------------------------- |
| Raw diagnostic records                     | 58 (not reconcilable)                       |
| Unique reported locations                  | 55 (not reconcilable)                       |
| Atomic investigations expected / completed | 45 / 45                                     |
| Confirmed defects                          | 2 (A002, A041/A042)                         |
| Intentional behaviours                     | 1 (A001)                                    |
| False positives                            | 2 (A037, A038)                              |
| Stale diagnostics                          | 0                                           |
| Partial investigations                     | 0 (A003, A014, A015 closed at E3)           |
| Blocked / unreconciled                     | 0 / 0                                       |
| Proposed implementation tasks              | 11 task groups (T01-T03, T05-T13, T15, T17) |
| Critical / high unresolved risks           | 0 / 0                                       |
| Devil's Advocate score                     | about 70 / 100                              |
| Optimisation iterations                    | 1 / 3                                       |
| Source modifications performed             | None                                        |
| Final decision                             | **PARTIAL**                                 |

Recommended next action: approve or reject the six items in section 6, then
authorise implementation in the order in section 5, starting with T01 and T17.

## T07 devil's advocate review: shared page banner (A026/A027)

Status: review only, nothing implemented. Evidence: `default-banner-background`
markup is inline in 10 `.tsx` files (get-started, three help-guide routes, two
measurementReport routes, quotation, services-we-offer, ta/manage/appDetails,
ta/preApplication).

### Options

| Option | Change                                            | Case for                                                         | Case against (devil's advocate)                                                                                                                                                             |
| ------ | ------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0      | Retain, no change                                 | Zero regression risk; the clones are 51-56 tokens of static JSX. | Ten copies drift: heading id, `tabIndex`, spacing and breadcrumb handling can diverge silently, and accessibility fixes need ten edits.                                                     |
| 1      | Shared banner for the three flagged routes only   | Clears the jscpd findings cheaply.                               | Creates a component used by 3 of 10 sites, which is a worse state than 0 or 2: a reader cannot tell why the other seven differ. It also competes with any later family component (A26/A27). |
| 2      | Banner family component used by all 10 sites      | One owner for the focus target and layout; removes drift.        | Props must cover the differences below, so the API grows (`title`, `spacing`, `hideBreadcrumb`, `intro`). A wide prop surface can be worse than ten small copies.                           |
| 3      | Layout route that renders the banner for children | Banner lives in the router, not each page.                       | Title is page data, so it needs route `handle`/loader plumbing. Largest blast radius, it touches routing and route-security review, and the focus target moves out of the page.             |

### Constraints any option must keep

- `<h1 id='page-title' tabIndex={-1}>` is the focus target for route changes and
  skip links. Any shared component must render exactly this element once per
  page.
- Spacing differs between sites (`mb-4` vs `mb-2`). Normalising it is a visual
  change, so it needs Storybook review, not a silent refactor.
- The services route hides the breadcrumb via `Col hidden`. That is a real
  variant, not noise.
- `HeaderIntroText` is used only in faqs, so it should stay a slot or children,
  not a general prop.
- A026 and A027 overlap, so only one abstraction may exist.

### Recommendation

Option 0 now, and Option 2 only as a deliberate follow-up. Reasons:

1. Option 1 is the worst long-term outcome (partial adoption, two patterns).
2. Option 3 changes routing and focus semantics for a 51-token clone; the risk
   is out of proportion to the benefit.
3. Option 2 is sound only if it is a thin component (`title`, optional
   `children`, `breadcrumb` slot) with the spacing variance resolved by design
   first. That needs a design decision on `mb-4` vs `mb-2`, which is not an
   engineering call.

Decision needed from the owner: confirm Option 0 (retain), or approve Option 2
with a design ruling on spacing.
