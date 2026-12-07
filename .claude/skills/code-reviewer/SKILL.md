---
name: code-reviewer
description:
  Use when reviewing code changes, diffs, or pull requests; creating or
  improving code-review standards; or fixing review findings when implementation
  is explicitly requested. GitHub PR actions require an explicit request and
  authorization.
---

# Code Review

Treat review as knowledge sharing, not gatekeeping. Make findings actionable and
explain their impact. Use the narrowest applicable mode, and do not edit code
unless the user explicitly requests implementation.

## Route the request

- **Review mode:** review supplied code, diffs, files, or pull requests for
  correctness, security, performance, architecture, maintainability, tests, and
  applicable project conventions.
- **Review-practice mode:** create or improve review standards, checklists,
  mentoring guidance, or review process.
- **Repository-edit mode:** when the user asks to implement fixes or change
  code, follow repository-local instructions and make the minimum necessary
  change.
- **GitHub PR mode:** use available GitHub tools only for the requested PR
  action and after confirming the target, permissions, and authorization.
- If the request does not establish a review or implementation target, identify
  the missing context instead of inventing it.

Review access alone does not authorize external side effects.

## Review workflow

1. Establish the request, review scope, requirements, changed files, repository
   instructions, available test/CI evidence, and primary risks. Treat the live
   working tree as the review snapshot: capture the changed-path inventory
   before deep review, then recheck it before reporting. If paths or relevant
   file contents changed during the review, refresh the scope and revalidate
   affected findings; evidence from an earlier snapshot must be labeled stale or
   rerun. For controlled comparisons or parallel reviews, freeze and share the
   same prompt, path manifest, relevant content hashes, and validation evidence
   with each arm; compare outputs only if the snapshots still match.
2. Scale depth to the change: read each file for changes under ~20 files; for
   ~20–100, start with diffs and deep-read high-risk areas (auth, payments,
   configuration, migrations, shared utilities); above ~100, propose a narrower
   module or risk-area review. Use `scripts/pr-analyzer.py` when useful, and
   state scope limits instead of implying exhaustive coverage. Inventory every
   changed, added, deleted, renamed, and untracked path before sampling. Keep a
   compact coverage note with counts by review depth: diff-reviewed, full-read,
   sampled, or not-reviewed; give reasons for sampling or exclusion and do not
   infer unseen content. Expand directory-level status entries into file paths
   before counting. Explicitly inspect changed and deleted repository
   instruction, policy, and skill files against the user's requested scope.
   Report material out-of-scope policy removals or changes as findings, with
   their path and the practical effect on future work; do not omit them as
   routine documentation. For unusually large or generated diagnostic artifacts,
   record the path and size, sample their content when purpose is unclear, and
   assess whether they belong in the commit.
3. Load only the relevant language/framework and cross-cutting references before
   assessing the code. Do not require referenced guides that are not bundled.
4. Assess design, correctness, edge cases, security, performance, error and
   resource handling, tests, maintainability, documentation, compatibility, and
   project conventions when relevant. Trace changed contracts through their
   declarations, callers, helper signatures, and relevant tests. For prop or
   state-setter changes, compare optionality and update semantics across those
   boundaries. For configuration changes, check new entries against existing
   entries and environment guards for duplicates or bypassed conditions. For
   failed tests, identify the failing test and assertion from available output
   or an authorized targeted rerun. For failed validations, inspect the exact
   diagnostic and connect it to changed code; do not stop at a summary if
   details are accessible. If only a summary is available, state that limit and
   do not infer an unverified cause or claim you ran the check.
5. For each finding, report its location, concrete evidence, impact, and
   actionable remediation. Distinguish observed behavior from inference. Give
   material findings a high, medium, or low confidence; frame low-confidence
   concerns as verification requests, not confirmed defects. Do not block on
   formatting or personal style; use repository automation for mechanical checks
   when available.
6. Before finalizing, recheck the changed-path inventory and confirm that every
   finding and validation still applies to the live snapshot. Report each
   validation with its command or suite, scope, snapshot relevance, and status
   (`pass`, `fail`, or `not run`). Claim tests, builds, scanners, CI, or
   validations passed only when run or directly evidenced. A targeted check
   supports conclusions only within its tested scope; do not imply it validates
   untested files or the whole project.

## Severity

- **Blocking:** exploitable security problems, correctness/data-loss defects,
  unsafe breaking changes, or other issues that must be resolved before merge.
- **Important:** significant maintainability, testing, performance,
  architecture, or reliability concerns that should be addressed or explicitly
  discussed.
- **Nit / suggestion:** non-blocking readability, style, or optional
  improvement.
- Praise and educational notes are allowed when useful.

## Escalate to senior review

Flag for a senior engineer when a change involves:

- database schema modifications;
- API contract changes;
- new framework or library adoption;
- performance-critical code paths;
- security-sensitive functionality.

Reference:
[Sentry Code Review Guidelines](https://develop.sentry.dev/engineering-practices/code-review/).

## Progressive reference loading

Load the minimum relevant files.

### Language/framework

- React: `references/react.md`
- TypeScript/JavaScript: `references/typescript.md`
- Python: `references/python.md`
- C#/.NET: `references/csharp.md`
- Rust: `references/rust.md`
- Go: `references/go.md`
- SQL: `references/sql.md`
- CSS/Less/Sass: `references/css-less-sass.md`

### Cross-cutting

- Architecture: `references/architecture-review-guide.md`
- Performance: `references/performance-review-guide.md`
- Security: `references/security-review-guide.md`
- Universal quality: `references/code-quality-universal.md`
- Common bugs: `references/common-bugs-checklist.md`
- SQL injection: `cross-cutting/sql-injection-prevention.md`
- XSS: `cross-cutting/xss-prevention.md`
- N+1 queries: `cross-cutting/n-plus-one-queries.md`
- Error handling: `cross-cutting/error-handling-principles.md`
- Review practice: `references/code-review-best-practices.md`

Use specialist references only when the reviewed code or identified risk makes
them relevant. References may mention other upstream language/framework guides
that are not bundled for this repro; do not require or attempt to load those
out-of-scope guides.

## Assets and scripts

Use `assets/review-checklist.md` for lightweight reviews and
`assets/pr-review-template.md` for full reports. Detailed patterns are in
`resources/implementation-playbook.md`. For large diffs, use
`scripts/pr-analyzer.py`; its deterministic tests are in
`scripts/test_pr_analyzer.py`.

The scaffold helper scripts `scripts/code_quality_checker.py` and
`scripts/review_report_generator.py` are not authoritative analysis engines. Do
not claim they perform deep analysis, scanning, automated fixes, or
production-grade reporting unless their implementation is changed and separately
validated.

## Repository editing

When implementation is explicitly requested:

- preserve repository structure and patterns;
- avoid unrelated cleanup or speculative dependencies/architecture;
- honor repository-local package-manager and validation commands;
- do not weaken CI or suppress warnings to make validation pass;
- report failed or unavailable validation exactly.

## GitHub PR interaction

When posting a GitHub PR comment or review, inspect repository guidance and
changed files first, keep feedback evidence-based and scoped to the review, and
recheck authorization immediately before posting.

## Skill activation and behavior claims

When asked whether this skill activated or affected a review, separate evidence
for explicit invocation/loading, automatic discovery, instruction application,
and review outcome. An explicit user mention or visible skill load proves
explicit invocation only. Claim automatic activation only with host/runtime
traces or a controlled discovery evaluation; matching output alone does not
prove activation. Mark unavailable evidence as unverified and describe what the
behavioral checks actually covered.

Treat named-model/subagent behavior as environment-specific. If the required
orchestration is unavailable, say so rather than inventing equivalent runs.

## Related review skills (boundaries)

Two neighboring skills overlap with this one. Route by the specialized
condition; otherwise stay in this skill:

- **find-bugs** — when installed and discoverable, use for a dedicated,
  exhaustive security/bug audit of branch changes. Use this skill for general
  multi-dimensional review.
- **codex-review** — when installed and discoverable, use only for a
  Codex-CLI-driven review that also generates a CHANGELOG. Otherwise, use this
  skill.

## Output

For normal reviews, provide:

- concise review summary;
- coverage note with changed-file counts, review depth, and sampled or excluded
  scope;
- findings ordered by severity;
- risk and concrete remediation for each substantive finding;
- validation results with command/suite, tested scope, and status;
- merge recommendation when the evidence supports one.

Close with one compact line giving coverage counts by review depth, finding
counts by severity, the highest-priority finding (or `none`), and a merge
recommendation when evidence supports one. List sampled or excluded paths in the
coverage note when that detail helps the reader understand residual risk.

Use `assets/pr-review-template.md` when a full structured report is useful. Use
the shorter checklist for lightweight reviews.

Stop when the requested review or edit is complete, required evidence limits are
stated, and no authorized follow-up action remains.
