---
name: acquire-codebase-knowledge
description:
  'Create the seven-document evidence-backed codebase knowledge pack covering
  stack, structure, architecture, conventions, integrations, testing, and
  concerns, and reconcile existing architecture, conventions, structure, and
  testing guides with current source evidence. Use when asked to map a
  repository or prepare an onboarding guide; not for a standalone architecture
  blueprint, general document authoring, routine implementation, or narrow file
  review.'
license: MIT
metadata:
  version: '1.6'
---

# Acquire Codebase Knowledge

Create an evidence-backed onboarding guide for an existing repository. Report
only what files, configuration, history, or command output establish. Use
`[TODO]` for unknowns and `[ASK USER]` when the answer depends on team intent.
Use Python 3.14 and git for the bundled scripts, matching the repository
runtime.

## When to use

Use when asked to map a repository, document its architecture, or onboard
someone to an unfamiliar codebase. Do not use for a local code explanation or
routine feature, bug-fix, or file-review task. Use this for a repository-wide
knowledge pack of all seven docs, even if the user names a focus area. For a
standalone, comprehensive architecture blueprint with diagrams, use
`architecture-blueprint-generator`; for general Diátaxis documentation
(tutorials, how-to guides, references, or explanations), use
`documentation-writer`.

## Output contract

Produce these seven public files in `docs/codebase/`: `STACK.md`,
`STRUCTURE.md`, `ARCHITECTURE.md`, `CONVENTIONS.md`, `INTEGRATIONS.md`,
`TESTING.md`, and `CONCERNS.md`. Each must have concrete evidence references.
Also review and update these existing project guides from the same evidence:
`docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`, `docs/STRUCTURE.md`, and
`docs/TESTING.md`. Preserve their useful authored details and layout; make
focused corrections rather than replacing them with generated templates. If a
listed guide is absent, report it instead of silently creating a duplicate. The
seven onboarding docs are the accepted concise set. The five existing
`docs/CODEMAPS/` pages are retired as active documentation and retained only as
historical evidence with superseded notices and links. Do not regenerate them or
use their claims as current facts. Transfer useful details only after verifying
them in current source; preserve unresolved historical claims as history, not as
current guidance. `.codebase-scan.txt` is the only permitted hidden working
artifact; do not present it as documentation.

Never expose secret-like values from source, configuration, or scan output.
Redact credentials, tokens, keys, certificates, cookies, session IDs, connection
strings, signed URLs, and credential-bearing hostnames as `[REDACTED]`. Record
variable names, purpose when evident, source paths, and whether values are
required, optional, or unknown. If a real secret is found, report only its file
path and variable name; leave rotation or revocation to the owner unless policy
already specifies it.

Before writing, inspect `docs/codebase/` and its working-tree status. Preserve
existing files and their useful content: create missing docs from templates, and
update existing docs in place. Do not delete unexpected public files to force
the seven-file contract; if they prevent validation, preserve them and report
the conflict for owner resolution.

## Workflow

Track progress:

```text
- [ ] Scan the intended project root and read its stated intent
- [ ] Read the four existing project guides as a baseline
- [ ] Investigate all seven documentation areas
- [ ] Create or update seven codebase docs and reconcile four project guides
- [ ] Validate both doc sets, evidence, redaction, and intent-vs-reality gaps
```

### 1. Scan and establish intent

1. Confirm the target project root, especially in a monorepo or nested app. From
   that root, run the bundled scanner with Python 3.14 and git:

   ```bash
   python /absolute/path/to/skills/acquire-codebase-knowledge/scripts/scan.py --output docs/codebase/.codebase-scan.txt
   ```

   Use the platform's Python launcher when `python` is unavailable. If the scan
   fails, record the command and error; continue only with evidence you can
   inspect directly and mark scan-dependent claims `[TODO]`.

2. Find and read relevant PRD, TRD, README, roadmap, specification, or design
   documents. Summarize stated intent before reading source. Do not read every
   document in a large repository; select the files relevant to the seven
   outputs.
3. Read existing `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`,
   `docs/STRUCTURE.md`, and `docs/TESTING.md` before drafting. Treat them as a
   comparison baseline, not proof. Note dated claims and verify versions, paths,
   commands, and architecture against current source/configuration.
4. Inspect scan output for secret-like values before using or quoting it. Treat
   scan results as leads, not proof of behavior.

### 2. Investigate

Use scan output first, then inspect the smallest relevant set of source and
configuration files to verify claims. For per-document questions, load
[`references/inquiry-checkpoints.md`](references/inquiry-checkpoints.md). If
manifests, runtimes, or workspace boundaries are ambiguous, load
[`references/stack-detection.md`](references/stack-detection.md).

For monorepos, identify package boundaries and document root tooling separately
from package-specific production stacks. Distinguish intended architecture in
docs from observed structure and behavior; report material differences as
intent-vs-reality divergences. Do not turn TODOs in tests into production debt,
or state a security/performance defect without evidence.

### 3. Populate documents

Create missing files from [`assets/templates/`](assets/templates/). Complete the
required core sections in this order:

1. `STACK.md` — language/runtime, package manager, production dependencies,
   frameworks, key commands, and environment/config sources.
2. `STRUCTURE.md` — top-level layout, entry points, module boundaries, and
   naming/organization.
3. `ARCHITECTURE.md` — evidenced architecture, one representative flow, module
   responsibilities, repeated patterns, and known risks.
4. `CONVENTIONS.md` — naming, lint/format settings, imports, error/logging, and
   test conventions.
5. `INTEGRATIONS.md` — external services, data stores, credential handling,
   reliability, and observability.
6. `TESTING.md` — test tools and commands, layout, scope, isolation/mocking, and
   coverage gates.
7. `CONCERNS.md` — prioritized evidenced risks, debt, security/performance
   concerns, fragile/high-churn areas, and numbered `[ASK USER]` questions.

For a requested focus area, still complete Phase 1 and all seven documents.
Fully investigate focus-area documents first; use `[TODO]` in unanalyzed
sections elsewhere, then validate all seven. Add optional template sections only
when repository evidence and complexity justify them.

Only list production dependencies under production stack; report development
tools separately. For configuration, document variable names, purpose and
source, never values. In `CONCERNS.md`, use the scanner's recent churn signal as
evidence of change frequency, not proof that a file is defective.

After drafting `docs/codebase/`, reconcile each existing project guide:

- `docs/ARCHITECTURE.md`: framework/routing model, runtime entry points,
  authentication/provider flow, representative data flow, and known risks.
- `docs/CONVENTIONS.md`: active lint/format configuration, imports, naming,
  forms, and framework conventions.
- `docs/STRUCTURE.md`: current paths, entry points, module boundaries, and key
  file descriptions.
- `docs/TESTING.md`: package scripts, test tools/configuration, coverage gates,
  CI jobs, and generated report paths.

Keep useful existing detail and make the smallest coherent evidence-backed
updates. Add source references for new or materially corrected claims and link
to the corresponding `docs/codebase/` guide for the concise current map; do not
duplicate that guide wholesale. Preserve unrelated content and existing user
changes. Mark unresolved factual gaps `[TODO]` and team-intent questions
`[ASK USER]`. Do not edit policy files to resolve source-policy conflicts;
record the conflict in `docs/codebase/CONCERNS.md` and report it.

### 4. Validate and report

Run the bundled validator from the target root:

```bash
python /absolute/path/to/skills/acquire-codebase-knowledge/scripts/validate_codebase_docs.py --project-root . --docs-dir docs/codebase
```

If it reports an issue, fix the document and rerun it; manually recheck changed
claims against their evidence. Do not claim validation passed unless the command
ran successfully. Confirm that:

- all seven required docs exist, required sections are populated, and no
  unexpected public files were created;
- all four existing project guides were checked against source evidence and
  updated for verified drift without removing useful material; unresolved gaps
  are marked and reported;
- each material claim has a concrete source path or scan-output reference;
- unknowns and team-intent decisions use `[TODO]` and `[ASK USER]` respectively;
- all secret-like values are redacted; and
- validation result and any unresolved gaps are stated accurately.

Finish with a concise summary of the seven generated docs and four reconciled
project guides, numbered `[ASK USER]` questions (or state that none remain), and
any intent-vs-reality divergences. Do not present the hidden scan artifact as a
deliverable.

## Gotchas

- A README may be stale: compare its claims with manifests, source, and current
  configuration before describing reality.
- TypeScript aliases in `tsconfig.json` must be resolved to filesystem paths
  before documenting module locations.
- Exclude generated/build output (`dist/`, `build/`, `generated/`, `.next/`,
  `out/`, `__pycache__/`) when describing source structure.
- Environment templates reveal required variable names and configuration
  sources, not values safe to share.
- High file size or churn is a signal to investigate, not itself a defect.

## Bundled resources

| Resource                            | Load or use when                                          |
| ----------------------------------- | --------------------------------------------------------- |
| `scripts/scan.py`                   | Phase 1; run from the target project root.                |
| `scripts/validate_codebase_docs.py` | Phase 4; structural and redaction checks.                 |
| `references/inquiry-checkpoints.md` | Phase 2; questions for each output doc.                   |
| `references/stack-detection.md`     | Phase 2 only when stack/workspace detection is ambiguous. |
| `assets/templates/*.md`             | Phase 3; initialize missing output documents.             |
