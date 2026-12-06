# Security Review Report Format

Use this structure when the user requests a detailed written report. Keep
findings scoped to the reviewed materials and separate confirmed issues from
items that need investigation.

## Summary

- **Scope reviewed:** <files, diff, route, dependency, prompt, or configuration>
- **Overall risk:** <short evidence-based summary>
- **Confirmed findings:** <count by severity>
- **Items to investigate:** <count>
- **Validation gaps:** <checks not performed or unavailable>

| Severity      | Confirmed findings |
| ------------- | -----------------: |
| Critical      |                  0 |
| High          |                  0 |
| Medium        |                  0 |
| Low           |                  0 |
| Informational |                  0 |

Replace the example counts with observed counts; omit a category only when the
report makes clear that the review did not assess it.

## Finding

### [Severity] [Short title]

- **Status:** Confirmed | Likely | Needs investigation
- **Confidence:** High | Medium | Low
- **Category:** <relevant security category>
- **Location:** `<path>:<line>`
- **Evidence:** <reachable source-to-sink or missing authorization path>
- **Impact:** <what an attacker or failure could cause>
- **Remediation:** <smallest safe change>
- **Validation:** <relevant test or check; say whether it was run>

Do not include exploit payloads, unnecessary attack steps, or copies of
credential-bearing source. If a secret is present, show only its file, line,
type, and a redacted marker such as `[REDACTED SECRET]`. Never place the value
in a report, terminal excerpt, example, or recommendation.

## Dependency finding

Include the package name and installed version, evidence source, advisory ID,
affected range, reachable use if known, and fixed version only when these were
verified against a current authoritative source or repository-supported scanner.
Do not infer that a package is vulnerable from an old watchlist or version
comparison alone.

## Closeout

State the exact scope reviewed, commands or tools actually run, observed
results, unrun checks, and remaining uncertainty. Use “No material issues found
in the reviewed scope” when appropriate; do not claim that a system is secure or
that unreviewed code is clear.
