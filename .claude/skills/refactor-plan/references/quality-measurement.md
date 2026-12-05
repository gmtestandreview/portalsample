# Quality measurement and complexity

Use in discovery, planning, each changed batch and final acceptance. Apply the
same language-aware measurement method to before and after; record tool/version,
configuration, scope, symbol and evidence. Prefer actual repository linters or
AST tools. If unavailable, use an inspectable manual source count where
reliable; label method and limitations. Never invent results. Unmeasurable
required limits remain UNVERIFIED and block acceptance unless a specific
authorised exception provides alternative verification compatible with mandatory
repository rules.

## Counting contract

- Function body lines: count distinct physical source lines containing
  non-comment implementation tokens belonging to the body (including JSX,
  expressions, nested function bodies and control-flow syntax); omit
  blank/comment-only lines and the outer body delimiters alone. A line with both
  code and comment counts once. Count expression-bodied functions by their
  expression span; count only body tokens on signature/body shared lines. Use
  normal repository formatting; never compress code to pass. Nested callback
  bodies count in enclosing body length and are also independently measured as
  functions.
- Formal parameters: count declared parameter slots, including optional,
  default, rest and destructured parameters (one slot each). Ignore
  language-only receiver annotations that are not runtime parameters; count
  explicit receiver parameters if they are actual arguments under the language
  semantics. Do not hide unrelated inputs in an object. Record required
  framework signatures and exceptions.
- Nesting: measure maximum active nested control-flow decisions/blocks within
  each function, starting at zero. `if`/else-if chains count one level at their
  branch; loops, switch/match, try/catch/finally branches and conditional
  expressions count one level each when they introduce control flow. Sibling
  cases/branches do not stack. A guard return ends its branch. Plain lexical
  blocks, JSX markup nesting, function declarations and simple boolean
  expressions do not add levels; nested ternaries do. Measure nested callbacks
  separately from their own root, while counting any enclosing decisions in the
  parent. Document language-specific equivalents and reconcile with stricter
  repository metrics; no silent changes to definitions between baseline and
  actual.
- Maxima: 20 implementation lines (preferred 5–10), 3 parameters (preferred
  0–2), 2 nesting levels, for new/materially changed in-scope functions.
  Identify existing in-scope violations; plan remediation within scope or record
  justified disposition without expanding it. Specific exceptions need measured
  violation, reason, alternatives, impact, verification and explicit approval;
  no waiver of mandatory repository requirements. Preferred ranges are not
  additional hard gates.

## Measurement register

| Metric ID / task / symbol | Metric and method/scope | Before | Target |
Actual | Evidence ID | Result / exception
ID | | --- | --- | --- | --- | --- | --- | --- | --- |

Include individual changed functions, not just maxima or averages. A new symbol
has a justified absent baseline; deleted symbols map to replacements or verified
removal. Record numeric targets before edits. For lint, type-check and tests
target zero required errors/failures; coverage/build thresholds follow
repository rules. Record duplication, cognitive/cyclomatic complexity, coupling,
code volume and indirection where meaningful and measurable; no universal
invented targets. Qualitatively assess each principle and provide evidence even
where numeric metrics are inappropriate. Track file/module boundaries, added
helpers, call depth, responsibility ownership, test seams and changed contracts.
Compare whole affected system, not isolated functions; reject improvements
obtained by shifting complexity, excessive indirection, artificial extraction or
parameter grouping. If a meaningful system-level regression is unavoidable,
document trade-off and obtain approval.
