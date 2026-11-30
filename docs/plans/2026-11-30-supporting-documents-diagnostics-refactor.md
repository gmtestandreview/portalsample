# Supporting Documents Diagnostics Refactor Plan

**Goal:** Clear the reported TypeScript and ESLint diagnostics in
`supportingDocuments.tsx` by routing the legacy module through the existing
React Hook Form implementation and aligning its remaining consumer.

**Architecture:** Keep `supportingDocuments.tsx` as a compatibility entry point
that re-exports `rhfSupportingDocuments.tsx`. This removes the stale Formik
implementation, its missing `Attachment/index-new` dependency, unsafe form/error
handling, and duplicate logic. The remaining `AppDetailsContent` consumer will
stop passing the unsupported `isSubmitted` prop.

**Tech stack:** React 19, TypeScript 6, React Hook Form, Vitest, ESLint.

## Source Inputs

- User diagnostics:
  `C:/Users/gregm/.codex/attachments/c8b0febc-783d-405b-b67a-b69dc7956b11/Pasted text.txt`
- `ClientApp/src/routes/ta/supportingDocuments.tsx`: the legacy Formik
  implementation and reported errors.
- `ClientApp/src/routes/ta/rhfSupportingDocuments.tsx`: the existing counterpart
  using `RhfAttachment`, `getIn`, `silentRequestFor`, and shared upload-error
  helpers.
- `ClientApp/src/routes/ta/types.ts`: shared `TASupportingDocumentsProps`; it
  does not define `isSubmitted`.
- `ClientApp/src/routes/ta/manage/appDetailsContent.tsx`: the only in-repository
  import of the legacy module found; it passes `isSubmitted`.
- `tests/unit/routes/ta/rhfSupportingDocuments.test.tsx`: existing behavior
  coverage for errors, uploads, access changes, deletion, category updates,
  summary mode, and progress cleanup.
- `tests/unit/routes/ta/appDetails.test.tsx`: existing details-page coverage for
  the supporting-documents summary and no-op upload callbacks.
- `package.json`: defines `test:unit` and project validation scripts.

## Assumptions and Unknowns

- The RHF component is the canonical implementation. The repository already has
  extensive tests for it, and the missing
  `ClientApp/src/components/Inputs/Attachment/index-new` file has no replacement
  compatible with the old Formik component.
- The diagnostics target `supportingDocuments.tsx`. The latest full type-check
  reports unrelated errors in `RhfNumberInput`, `RhfOrganisationNameLookup`,
  `RhfTextAreaInput`, `RhfTextInput`, `acceptQuote/deliveryAndReturn.tsx`,
  `applicationDetailsStatus.tsx`, and `GridList.stories.test.tsx`; those are
  outside this plan.
- Both `supportingDocuments.tsx` and `manage/appDetailsContent.tsx` are
  currently untracked. Preserve temporary copies before editing because Git
  cannot restore their current contents.
- Before implementation, verify whether `AppDetailsContent` has an intended
  runtime caller outside the repository search results. The RHF component
  requires a React Hook Form `FormProvider`. If a Formik-only caller exists,
  stop and revise the integration choice before changing the module.

## Requirement Traceability

| Requirement                                                                                                                                                                  | Task(s) | Notes                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------- |
| Remove the missing attachment-module error and duplicate legacy implementation                                                                                               | 1, 2    | Re-export the tested RHF component from the requested module path.           |
| Remove diagnostics caused by unsafe Formik paths, MSAL account typing, optional filenames, error index signatures, enum comparisons, assertions, and the unread `gone` state | 2       | These diagnostics belong to the legacy implementation and disappear with it. |
| Remove the unsupported `isSubmitted` prop and adjacent compile/lint issues in the consumer                                                                                   | 2       | Keep edits local to `appDetailsContent.tsx`.                                 |
| Preserve supporting-document behavior                                                                                                                                        | 1, 3    | Run the existing RHF behavior suite through the compatibility module.        |

## Files and Responsibilities

| Path                                                   | Action | Responsibility                                                                                                       |
| ------------------------------------------------------ | ------ | -------------------------------------------------------------------------------------------------------------------- |
| `ClientApp/src/routes/ta/supportingDocuments.tsx`      | Modify | Keep the existing import path and re-export the RHF implementation.                                                  |
| `ClientApp/src/routes/ta/manage/appDetailsContent.tsx` | Modify | Remove the unsupported `isSubmitted` prop and resolve local type/lint errors revealed by the project check.          |
| `tests/unit/routes/ta/rhfSupportingDocuments.test.tsx` | Modify | Import the component through `supportingDocuments.tsx` so its existing behavior cases verify the compatibility path. |
| `tests/unit/routes/ta/appDetails.test.tsx`             | Test   | Run existing details-summary and inert-upload regression cases without changing their assertions.                    |

## Execution Plan

### Phase 1: Characterize the compatibility path

- [x] Confirm the intended provider context for `AppDetailsContent`; stop if an
      active Formik-only caller is found.
- [x] Change the component import in
      `tests/unit/routes/ta/rhfSupportingDocuments.test.tsx` from
      `rhfSupportingDocuments` to `supportingDocuments`.
- [x] Run the focused suite before implementation.

Run:

```powershell
npm run test:unit -- tests/unit/routes/ta/rhfSupportingDocuments.test.tsx
```

Expected before implementation: the suite fails while resolving the missing
`Attachment/index-new` module or because the legacy component expects Formik
context. This confirms the test exercises the broken compatibility path.

Observed: 38 of 38 tests failed at module resolution because
`Attachment/index-new` is missing.

### Phase 2: Replace the stale implementation

- [x] Back up both untracked source files to temporary files outside the
      repository.
- [x] Replace the body of `ClientApp/src/routes/ta/supportingDocuments.tsx`
      with:

```tsx
export { default } from './rhfSupportingDocuments';
```

- [x] In `ClientApp/src/routes/ta/manage/appDetailsContent.tsx`, remove the
      `isSubmitted` constant and prop because the RHF component does not accept
      or use them.
- [x] In that same file, change the React import to a type-only import, remove
      the unused `name` prop from `AppDetailsContentProps` and its
      destructuring, and pass `inert={isModalOpen}` so its value matches the
      boolean DOM type while retaining the existing modal behavior.

### Phase 3: Verify behavior and diagnostics

- [x] Run the compatibility and details-page regression tests.

Run:

```powershell
npm run test:unit -- tests/unit/routes/ta/rhfSupportingDocuments.test.tsx tests/unit/routes/ta/appDetails.test.tsx
```

Expected: both suites pass; the RHF suite now loads the component through the
compatibility path.

Observed: 2 test files passed; 74 tests passed.

- [x] Run ESLint on the changed source files.

Run:

```powershell
npx eslint ClientApp/src/routes/ta/supportingDocuments.tsx ClientApp/src/routes/ta/manage/appDetailsContent.tsx
```

Expected: no diagnostics in either changed source file.

Observed: ESLint exited successfully with no diagnostics in either file.

- [x] Run the repository type-check and inspect the output for the two changed
      files.

Run:

```powershell
npm run type-check
```

Expected: no diagnostics for `supportingDocuments.tsx` or
`appDetailsContent.tsx`. The full command may remain nonzero for the unrelated
input components, `deliveryAndReturn.tsx`, `applicationDetailsStatus.tsx`, and
GridList story errors listed above.

Observed: neither changed file appears in the diagnostics. The full command
still exits nonzero for the unrelated files listed above.

## Safety, Rollback, and Verification

- **Risk:** Replacing the legacy module changes its form-context dependency from
  Formik to React Hook Form. The provider-context check in Phase 1 is a gate;
  the compatibility test suite must run under the RHF provider.
- **Risk:** Both source files are untracked, so a normal Git checkout cannot
  restore their current contents. Repository search found no runtime caller for
  `AppDetailsContent`; only its definition appears in the codebase.
- **Checkpoint:** Before Phase 2, run:

  ```powershell
  $supportingDocumentsBackup = Join-Path $env:TEMP 'w4-supportingDocuments.tsx.before-refactor-20261201'
  $appDetailsContentBackup = Join-Path $env:TEMP 'w4-appDetailsContent.tsx.before-refactor-20261201'
  Copy-Item -LiteralPath 'ClientApp/src/routes/ta/supportingDocuments.tsx' -Destination $supportingDocumentsBackup
  Copy-Item -LiteralPath 'ClientApp/src/routes/ta/manage/appDetailsContent.tsx' -Destination $appDetailsContentBackup
  ```

- **Rollback:** If the compatibility tests fail for behavior reasons, restore
  both untracked source files from their temporary backups, revert the test
  import with the normal worktree diff, and revise the provider integration
  before retrying.
- **Verification:** The targeted unit suites and targeted ESLint command are the
  pass/fail gates. The full type-check is informational for unrelated errors,
  but must show no diagnostics in the two changed source files.

## Final Validation

- Requirement coverage: PASS
- Exact paths and commands: PASS
- Behavior tests before implementation: PASS (existing tests are routed through
  the compatibility path before replacing the implementation)
- Expected results and known unrelated failures: PASS
- Rollback for the untracked target: PASS
- No unresolved drafting placeholders: PASS
- Focused unit tests: PASS (74 tests)
- Targeted ESLint: PASS
- Full type-check: PARTIAL (no errors in the changed files; unrelated errors
  remain)
- Plan formatting: PASS
  (`npx oxfmt --check docs/plans/2026-11-30-supporting-documents-diagnostics-refactor.md`)
- Self-review score: 97/100
- Independent plan review: Direction approved; reviewer confirmed the target
  errors are addressed and called out the type-check limitation and
  untracked-file backup.
- Critical failures: None; provider context is an implementation gate in
  Phase 1.

## Execution Handoff

- Plan path:
  `docs/plans/2026-11-30-supporting-documents-diagnostics-refactor.md`
- Blocking unknown: None found in repository search; `AppDetailsContent` has no
  in-repository runtime caller.
- Execution mode: Executed. The untracked target and consumer were backed up
  before their changes.
