# Clean-code standards

Apply on every multi-file refactor. Mandatory limits and approval rules in
SKILL.md govern; measurement details are in the quality measurement reference.

## 2. Core clean-code principles

| Principle | Required decision rule                                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| SRP       | Each function, class and module has one cohesive responsibility; split by reason to change, not arbitrary fragments.                 |
| DRY       | Reuse established patterns and extract stable, semantically equivalent behaviour when clearer; retain deliberate differences.        |
| KISS      | Choose the simplest complete solution that works; compare direct implementation or no change before adding complexity.               |
| YAGNI     | Do not add unused features, options, speculative abstractions or premature generalisation.                                           |
| Boy Scout | Leave touched code cleaner through relevant, proportionate improvements within approved scope; propose unrelated cleanup separately. |

Preserve observable behaviour, contracts and error semantics unless a change is
explicitly required. Make side effects and mutation explicit; do not
unexpectedly mutate inputs, caller data or shared state. Keep changes reviewable
and testable.

## 3. Naming standards

| Element   | Standard                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------- |
| Variables | Reveal intent (`userCount`, not `n`); avoid unclear abbreviations.                                                  |
| Functions | Use verb + noun where applicable (`getUserById`, not `user`); respect required framework names.                     |
| Booleans  | Use question-form names (`isActive`, `hasPermission`, `canEdit`).                                                   |
| Constants | Use SCREAMING_SNAKE_CASE for named constants (`MAX_RETRY_COUNT`) where compatible with the language and repository. |

If a name needs a comment to explain its purpose, rename it; retain comments for
intent, constraints or non-obvious decisions, not obvious implementation. Name
meaningful magic values; keep simple self-explanatory values inline.

## 4. Function design and complexity limits

| Rule           | Standard                                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Small          | Maximum 20 nonblank, non-comment implementation lines in a function body; aim for 5–10.                                   |
| One thing      | One cohesive responsibility; split god functions by responsibility.                                                       |
| One level      | Keep one level of abstraction per function; separate orchestration from low-level details when meaningful.                |
| Few arguments  | Maximum 3 formal parameters; prefer 0–2. Group only genuinely related data; do not hide unrelated arguments in an object. |
| Side effects   | Avoid unexpected input mutation; isolate and make necessary effects explicit.                                             |
| Flat structure | Maximum 2 nested control-flow levels within a function; prefer guard clauses.                                             |

Count each formal parameter (including optional, default and rest parameters).
Count physical nonblank, non-comment body lines without compressing statements;
count nested control-flow constructs, not the function itself. Treat these as
maximums for new or materially changed in-scope functions, not repository-wide
cleanup targets. Identify existing in-scope violations during discovery. If a
limit conflicts with a required signature, cohesion, framework or safety, record
the measured violation, reason, alternatives, impact and verification. Obtain
explicit approval for the specific exception before accepting it; no exception
may bypass mandatory repository rules. Do not manufacture trivial helpers,
artificial parameter objects or dense formatting to meet a metric.

## 5. Code structure and anti-patterns

Use guard clauses for edge cases, flat control flow, composition of focused
functions and colocation of related code. Extract reusable code only when its
responsibility or stable reuse justifies a boundary.

| Avoid                            | Prefer                                                                             |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| Commenting every line            | Self-documenting code; remove obvious comments.                                    |
| Helper for a trivial one-liner   | Inline it unless a named contract, stable reuse or test seam justifies extraction. |
| Factory for two simple objects   | Direct instantiation unless lifecycle or polymorphism warrants a factory.          |
| `utils.ts` with one local helper | Colocate with its consumer unless an independent shared boundary is justified.     |
| "First we import..." narration   | Implement working code; concise evidence-based closeout.                           |
| Deep nesting                     | Guard clauses and focused composition.                                             |
| Magic numbers                    | Meaningful named constants.                                                        |
| God functions                    | Split by cohesive responsibility and abstraction level.                            |

## 6. What to Remove

- Extra comments that a human wouldn't add or are inconsistent with the rest of
  the file
- Extra defensive checks or try/catch blocks that are abnormal for that area of
  the codebase (especially if called by trusted/validated codepaths)
- Casts to `any` to get around type issues
- Inline imports in Python (move to top of file with other imports)
- Any other style that is inconsistent with the file
