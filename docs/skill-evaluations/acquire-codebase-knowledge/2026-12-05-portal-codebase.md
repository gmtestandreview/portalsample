# Skill evaluation: acquire-codebase-knowledge

## Run record

- Date: 2026-12-05 (Australia/Sydney)
- Target: NMI customer portal worktree `w4-account-contact`
- Repository HEAD: `6374be65479dd94e7abbcb2b7cc39d873a596ec5`
- Candidate skill: `.github/skills/acquire-codebase-knowledge/SKILL.md`
- Candidate skill version and final hash are recorded in the ownership follow-up
  below.
- Evaluation mode: Codex manually followed the candidate workflow. This is an
  observed task run, not an independent agent comparison or a test of the GitHub
  Copilot skill loader.
- Worktree was already dirty. `scripts/scan.py` and root package manifests had
  pre-existing edits; no changes were made to those files in this evaluation.
  The seven files under `docs/codebase/` and this report were created for this
  run.

## Behavioral evidence

| Case                                                           | Result | Evidence                                                                                                                                                                                                                   |
| -------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Explicit request to execute the skill against a named codebase | PASS   | The workflow produced the requested seven codebase documents from repository evidence.                                                                                                                                     |
| Required document set and output shape                         | PASS   | `docs/codebase/` contains exactly `STACK.md`, `STRUCTURE.md`, `ARCHITECTURE.md`, `CONVENTIONS.md`, `INTEGRATIONS.md`, `TESTING.md`, and `CONCERNS.md`.                                                                     |
| Python runtime and scanner operation                           | PASS   | Scanner ran under Python 3.14.7 with exit code 0. Its temporary `.codebase-scan.txt` output was deleted after use.                                                                                                         |
| Output validation                                              | PASS   | `validate_codebase_docs.py --project-root . --docs-dir docs/codebase` exited 0.                                                                                                                                            |
| Markdown formatting and whitespace                             | PASS   | Scoped Oxfmt check and `git diff --check` both exited 0.                                                                                                                                                                   |
| Source-grounded comparison with supplied baseline              | PASS   | The five `docs/CODEMAPS/*.md` files were compared with current package metadata, route/configuration files, environment typing, storage helpers, test configuration, and project docs. Material drift is summarized below. |
| Secret-safe reporting                                          | PASS   | Credential-pattern scan reported zero matches. No secret values or raw scanner output were included in generated docs or this report.                                                                                      |
| Skill auto-selection in its intended host                      | NHR    | No GitHub Copilot loader or independent host activation harness was available in this session. Manual execution cannot prove automatic activation.                                                                         |
| Near-miss selection and no-skill control                       | NHR    | No harness was available to run controlled prompts with and without the skill. This run is not an independent baseline comparison.                                                                                         |

NHR means “not harness-runnable here,” not pass. Activation confidence therefore
remains unverified.

## Baseline comparison findings

The supplied `docs/CODEMAPS/` files are useful historical context but do not
describe the current snapshot consistently:

- `architecture.md` and `frontend.md` describe React 18 and a React Router v7
  `createBrowserRouter` application. The current package declares React 19.3.1
  and React Router 8.5.3; source uses React Router Framework Mode through
  `entry.client.tsx`, `root.tsx`, `routes.ts`, and `react-router.config.ts`,
  with SSR disabled.
- `frontend.md` describes Storybook 10; the current package declares Storybook
  11.0.1.
- `frontend.md` still mentions Formik alongside React Hook Form. Current project
  guidance says the Formik migration is complete, and the active package uses
  React Hook Form/Yup.
- `backend.md` describes a .NET backend and `VITE_API_URL`. The backend
  implementation is outside this snapshot, so the backend claim could not be
  confirmed. `VITE_API_URL` was not found in `ClientApp/src` and is absent from
  the current `EnvType`; the generated NSwag client is present, but that alone
  does not establish the deployed backend architecture.
- `data.md` describes session storage as the storage pattern. Current source
  also defines typed local-storage wrappers. The generated docs describe these
  as client-side storage utilities without inferring their production usage
  beyond inspected call sites.
- Current `docs/TESTING.md` says `test:all` omits quality regressions; the
  active package script includes `test:quality:regression`.
- Repository policy describes React Router v7, which conflicts with current
  package/configuration evidence for Router 8. Generated docs follow the
  inspected source and record the policy conflict in `CONCERNS.md`; the policy
  itself was not changed.

## Scan and evidence limitations

The scanner completed successfully, but its inventory included large
`.agent-sync/logs` and `.tokensave` data and produced noisy code metrics from
those paths. Those tool-state artifacts were not treated as application
evidence, and the temporary scan output was removed. Source inspection and the
supplied baseline were used for the substantive claims. The tokensave index
reported a rebuild in progress; exact reads/searches were supplemented by direct
source inspection where needed.

The run records the working-tree snapshot at the stated HEAD, not a clean
checkout. Baseline file hashes (SHA-256):

| Baseline                        | SHA-256                                                            |
| ------------------------------- | ------------------------------------------------------------------ |
| `docs/CODEMAPS/architecture.md` | `F52AAE8AF6FCA34E8F03234DED311431A8A01A5B1875074A7C649A107607F983` |
| `docs/CODEMAPS/backend.md`      | `547CEC69087C7A083BE3CB01B26D890A3E056A58DAA0BFEBC731E1552DACB8EE` |
| `docs/CODEMAPS/data.md`         | `8C2C1AA1F94626B8E1394B568E1DC6D9FF3AA8A04B9A84B4EE7C965C0674ACE0` |
| `docs/CODEMAPS/dependencies.md` | `6A5331519AD9A8109B0653CD45628175110DA9F9EB5F966C1AFD642291A5A423` |
| `docs/CODEMAPS/frontend.md`     | `5A04360F6494E50DA3CCBF0151243ABE2B1F451719D58408BFCF91323F603EB6` |

## Recommendation

**HOLD for activation claims.** The generated output and local validation
passed, but behavior-critical automatic activation, near-miss selection, and
no-skill control remain NHR. Run those cases in the intended skill host before
treating activation behavior as validated.

## Follow-up: existing project guides

After the initial evaluation, the skill contract was expanded to reconcile the
four existing project guides alongside the seven generated maps. This follow-up
updated:

- `docs/ARCHITECTURE.md` with the current Framework Mode entry flow, route
  registry, API boundary, evidence paths, and the unresolved Router 7 policy vs
  Router 8 source mismatch. The previous `App.tsx` relationship example is
  explicitly labeled historical.
- `docs/CONVENTIONS.md` with the active flat ESLint config, current route-layout
  conventions, completed React 19 migration note, and current evidence paths.
- `docs/STRUCTURE.md` with the current entry points, route manifest, router
  config, and evidence paths. Existing unrelated edits were preserved.
- `docs/TESTING.md` with current test suite scope, package script behavior,
  route manifest location, Playwright version, and a clear label on dated
  scenario counts. Existing unrelated edits were preserved.

The follow-up changes are documentation-only. The activation cases remain NHR;
this update does not change the HOLD recommendation.

## Follow-up: documentation ownership decision

The user accepted `docs/codebase/` as the concise onboarding set, retained the
four detailed guides as maintained references, and resolved the open question in
`CONCERNS.md`. The five legacy pages are retired as active documentation but
remain in place with superseded notices and links to their current replacements.

Updated references and ownership instructions:

- `.claude/agents/doc-updater.md` now maintains the accepted set and detailed
  guides and no longer invokes the absent `scripts/codemaps/generate.ts` path.
- `docs/agent-instructions/project-patterns.md` points to the relevant current
  codebase pages and records the Router 7 policy vs Router 8 package mismatch.
- `README.md` links all seven onboarding docs and uses current package versions.
- `AGENTS.md` points agents to the accepted onboarding set; `CLAUDE.md` remains
  unchanged because it imports `AGENTS.md` and had no direct codemap paths.
- `.github/skills/acquire-codebase-knowledge/SKILL.md` records the accepted set
  and retired-page handling; `skills/using-a-team/SKILL.md` remains unchanged
  because its route to `doc-updater` is still correct.

The baseline's useful integration, architecture, dependency, testing, and form
themes are represented in `docs/codebase/` and the detailed guides. The old
route tree, React 18/Router 7/Storybook 10 assumptions, session-only storage
claim, `VITE_API_URL`, .NET runtime assertion, and branch-specific changes were
not carried forward as current facts. The old API client class inventory did not
match the current generated client and was not reproduced.

Skill version: `1.6`. Final candidate SHA-256:
`CBDC0DF6DC48A28084B32B23F1669B53A0B399B8B08AF6895C37E8B59484461F`. Static
validation results are recorded in the task closeout; activation and near-miss
execution remain NHR.
