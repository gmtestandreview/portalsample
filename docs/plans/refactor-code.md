# NMI Service Portal — Atomic Diagnostic Investigation and Dependency Impact Analysis

## 1. Role and expert review panel

Act as a coordinated panel of five senior engineering specialists:

| Expert                                           | Responsibility                                                                                                    |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Principal Software Architect                     | Architecture, dependency mapping, SOLID principles, coupling and integration contracts                            |
| Senior React and TypeScript Engineer             | React lifecycle, TypeScript strictness, asynchronous execution, component behaviour and state management          |
| Senior Quality and Test Automation Engineer      | Vitest, Storybook, interaction testing, test isolation, regression coverage and behavioural parity                |
| Security, Performance and Accessibility Engineer | Regex complexity, global state mutation, runtime performance, accessibility and defensive engineering             |
| Devil’s Advocate and Quality Governance Lead     | Challenge assumptions, independently review evidence, identify hidden regressions and enforce acceptance criteria |

Each specialist must independently assess findings relevant to their discipline.
Reconcile disagreements through source evidence, documented engineering
contracts and reproducible verification.

Do not manufacture consensus where evidence is insufficient.

## 2. Mission

Conduct a comprehensive, atomic investigation of all reported diagnostics in the
NMI Service Portal worktree:

`.worktrees/w4-account-contact`

For every diagnostic:

- Identify the actual root cause.
- Determine whether the diagnostic represents a genuine engineering defect.
- Establish the existing behavioural contract.
- Identify direct and transitive upstream dependencies.
- Identify direct and transitive downstream consumers.
- Identify functional, architectural, security, performance, accessibility and
  testing impacts.
- Evaluate alternative remediation approaches.
- Recommend the safest evidence-supported resolution.
- Define regression tests and acceptance criteria.
- Establish remediation dependencies and execution order.

The objective is not simply to remove lint warnings. The objective is to improve
engineering quality while preserving intended behaviour, business requirements,
public contracts and test integrity.

## 3. Operating mode

**INVESTIGATION AND PLANNING ONLY**

Do not modify application code, tests, configuration files, generated artefacts
or governance manifests during this investigation.

Produce proposed changes and an implementation-ready remediation plan.

Wait for explicit approval before implementing remediation.

Read-only repository inspection, existing test execution and non-destructive
diagnostic commands are permitted where authorised and available.

## 4. Engineering constraints

Apply the following principles:

| Principle               | Mandatory application                                                                        |
| ----------------------- | -------------------------------------------------------------------------------------------- |
| SRP                     | Each function, component and module should have a coherent responsibility.                   |
| DRY                     | Consolidate genuine semantic duplication, not merely similar syntax.                         |
| KISS                    | Prefer the simplest behaviour-preserving solution.                                           |
| YAGNI                   | Do not introduce speculative abstractions or unused capabilities.                            |
| SOLID                   | Preserve coherent interfaces and dependency boundaries.                                      |
| Boy Scout Rule          | Improve affected code without uncontrolled scope expansion.                                  |
| Behavioural parity      | Preserve existing observable behaviour unless a defect is established and a change approved. |
| Type safety             | Preserve strict typing and public type contracts.                                            |
| Security by design      | Resolve genuine security weaknesses at their root cause.                                     |
| Accessibility by design | Preserve semantic meaning and assistive technology behaviour.                                |
| Test integrity          | Never weaken tests merely to satisfy static analysis.                                        |

Additionally:

- Use the repository's installed framework and tooling versions.
- Verify the active React, TypeScript, Vite, Vitest, Storybook, ESLint,
  SonarQube, jscpd and Python versions.
- Use the repository's authorised package manager and existing commands.
- Retain the project's configured 100% coverage gates; do not reduce thresholds.
- Retain Python 3.14 compatibility.
- Preserve ESM conventions for JavaScript and TypeScript tooling.
- Do not introduce new dependencies without demonstrated necessity.
- Do not introduce lint suppressions, scanner exclusions, blanket ignores or
  unjustified type assertions.
- Do not modify generated API clients, vendor code or governed artefacts without
  explicit authorisation.
- Do not overwrite or revert existing uncommitted changes.
- Do not change code merely to satisfy a metric.
- Do not assume a scanner recommendation is necessarily the correct engineering
  solution.

## 5. Phase 0 — Repository discovery and baseline

Before investigating individual findings:

### 0.1 Establish repository identity

Identify and record:

- Repository root.
- Active worktree.
- Active branch.
- Current Git commit SHA.
- Working tree status.
- Existing staged and unstaged changes.
- Applicable repository instructions.
- Relevant agent definitions and skills.
- Architecture and governance documentation.

Confirm that the investigation is operating against `w4-account-contact`.

If the worktree is unavailable, record the blocker and do not substitute another
branch silently.

### 0.2 Establish tooling baseline

Inspect the relevant:

- Package manifests and lockfiles.
- TypeScript configurations.
- ESLint configurations.
- SonarQube quality profiles and available analyzer versions.
- Markdownlint configurations.
- jscpd configurations and exclusions.
- Vitest configurations.
- Storybook configurations.
- Python configurations.
- CI/CD workflows.
- Coverage thresholds.
- Governance and documentation validation commands.

Determine the applicable configuration for each affected file.

### 0.3 Reconcile diagnostics

The supplied baseline consists of:

- 58 raw diagnostic records.
- 55 unique reported diagnostic locations.
- 45 atomic investigations.
- 11 diagnostic categories.
- 22 unique reported asynchronous execution warnings.
- 11 unique jscpd clone pairs.

Reconcile duplicate records, mirrored clone reports and related diagnostic
locations.

Preserve the original rule ID, file path, line range, diagnostic message and
source.

Line numbers are discovery anchors, not immutable source identifiers.

If source lines have moved, identify the corresponding symbol or code construct
and record the updated location.

Classify additional findings separately. Do not silently expand the original
investigation scope.

### 0.4 Establish baseline verification

Where available, execute and record the existing:

- Type-check.
- ESLint checks.
- Markdownlint checks.
- Python linting and type-checking.
- Unit tests.
- Storybook component tests.
- Storybook interaction tests.
- Application end-to-end tests.
- Accessibility tests.
- Coverage checks.
- jscpd analysis.
- SonarQube analysis.
- Governance validation.

For every command, record the command, exit code, result and relevant evidence.

Identify pre-existing failures separately from findings attributable to
subsequent changes.

If a tool is unavailable, record NOT RUN. Do not report it as passed.

**Gate 0:** Repository identity, scope, diagnostic reconciliation and baseline
availability are established.

## 6. Phase 1 — Atomic investigation register

Investigate every atom individually.

Paths beginning with `src/` are relative to `ClientApp/`. All other paths are
relative to the worktree root.

The following upstream and downstream areas are investigation hypotheses.
Confirm actual dependencies from the repository rather than treating them as
established facts.

### A. Documentation, security and authentication

| Atom | File and original location                                 | Rule  | Specific investigation and impact hypothesis                                                                                                                                                                              |
| ---- | ---------------------------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A001 | `.claude/agents/typescript-reviewer.md:16`                 | MD041 | Inspect YAML frontmatter, heading hierarchy and agent definition requirements. Trace upstream agent-loading conventions and downstream agent discovery, instruction parsing and Markdown validation.                      |
| A002 | `analysis/extract_topology.py:106`                         | S8786 | Analyse the regex, backtracking characteristics and input constraints. Trace upstream topology input sources and downstream extracted dependency data, generated reports and execution performance.                       |
| A003 | `src/authentication/AccountProvider.stories.tsx:378`       | S9382 | Determine why the loop awaits each operation. Trace account fixtures, authentication context and provider state; assess downstream account transitions, Storybook assertions and authentication regression coverage.      |
| A004 | `src/components/modals/Modals.stories.tsx:7–8`             | S3863 | Investigate both imports from `accountContext`. Trace value and type exports, module initialisation and TypeScript import configuration. Verify downstream modal stories, context providers and test compilation.         |
| A005 | `src/components/Utilities/HashLink.stories.tsx:87–89`      | S7761 | Identify the exact attribute and assertion. Trace upstream HashLink attribute generation and downstream navigation behaviour, DOM assertions and accessibility-related attributes.                                        |
| A006 | `src/components/Inputs/RhfDatePicker/dateFieldValue.ts:56` | S7761 | Determine the purpose of attribute-presence detection. Trace date field generation, React Hook Form integration and date-value handling; assess downstream form validation, parsing, date selection and submitted values. |

### B. Component interactions, icon fonts and instrumentation

| Atom | File and original location                                 | Rule              | Specific investigation and impact hypothesis                                                                                                                                                      |
| ---- | ---------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A007 | `src/components/Pagination/Pagination.stories.tsx:148`     | S9382             | Investigate the first awaited operation. Determine whether it changes pagination state and whether later actions depend on that state.                                                            |
| A008 | `src/components/Pagination/Pagination.stories.tsx:149`     | S9382             | Investigate the second awaited operation. Establish its dependency on A007 and its effect on page navigation assertions and test determinism.                                                     |
| A009 | `src/components/RequestList/paRequestItem.stories.tsx:197` | S9382             | Trace request fixtures, interaction handlers and state transitions. Assess downstream request item rendering, action availability and interaction assertions.                                     |
| A010 | `src/fonts/nmi-iconfonts.css:13`                           | unknownProperties | Investigate the provenance and purpose of `speak`. Determine whether the stylesheet is generated. Trace icon-font imports and downstream icon rendering, accessibility and browser compatibility. |
| A011 | `src/instrumentation/AppLogger.stories.tsx:94`             | S9382             | Trace logger inputs, mocks and execution order. Assess downstream telemetry assertions, event counts and mock isolation.                                                                          |
| A012 | `src/instrumentation/AppLogger.stories.tsx:154`            | S9382             | Investigate this operation independently from A011. Verify whether repeated logging operations depend on shared state, event ordering or earlier assertions.                                      |

### C. Accept Quote step persistence

| Atom | File and original location                                              | Rule  | Specific investigation and impact hypothesis                                                                                              |
| ---- | ----------------------------------------------------------------------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| A013 | `src/routes/acceptQuote/AcceptQuoteStepPersistence.stories.tsx:72–76`   | S9382 | Investigate the awaited expression and enclosing loop. Trace setup, fixtures, persistence operations and restoration behaviour.           |
| A014 | `src/routes/acceptQuote/AcceptQuoteStepPersistence.stories.tsx:115`     | S9382 | Establish whether this operation changes wizard state, storage or step progression.                                                       |
| A015 | `src/routes/acceptQuote/AcceptQuoteStepPersistence.stories.tsx:116`     | S9382 | Establish whether the operation consumes state produced by A014. Assess persistence assertions and execution ordering.                    |
| A016 | `src/routes/acceptQuote/AcceptQuoteStepPersistence.stories.tsx:139–141` | S9382 | Investigate asynchronous sequencing in the remaining reported loop. Trace persistence lifecycle, restoration, shared storage and cleanup. |

For A013–A016, explicitly investigate whether remediation could affect:

- Step progression.
- Previously persisted state.
- Restoration after navigation or reload.
- State isolation between tests.
- Application or quotation identity.
- Storage read/write order.
- Assertions that establish persistence correctness.

### D. Shared helper function stories

| Atom | File and original location                              | Rule  | Specific investigation and impact hypothesis                                            |
| ---- | ------------------------------------------------------- | ----- | --------------------------------------------------------------------------------------- |
| A017 | `src/routes/common/HelperFunctions.stories.tsx:102`     | S9382 | Identify the awaited operation, helper under test and shared fixture dependencies.      |
| A018 | `src/routes/common/HelperFunctions.stories.tsx:105`     | S9382 | Determine whether execution depends on state, side effects or output from A017.         |
| A019 | `src/routes/common/HelperFunctions.stories.tsx:193`     | S9382 | Establish iteration independence and trace the helper's production consumers.           |
| A020 | `src/routes/common/HelperFunctions.stories.tsx:373`     | S9382 | Inspect asynchronous setup, mocks and state changes associated with this scenario.      |
| A021 | `src/routes/common/HelperFunctions.stories.tsx:384`     | S9382 | Determine whether the scenario depends on ordered interactions or shared mutable state. |
| A022 | `src/routes/common/HelperFunctions.stories.tsx:409–413` | S9382 | Examine the complete awaited expression, nested operations and assertion ordering.      |

For A017–A022, map every tested helper to its implementation and all actual
consumers.

Establish whether changes to test execution would mask regressions in the helper
functions identified in A023–A025.

Do not assume that similarly named stories test identical behaviour.

### E. Shared helper function duplication

| Atom | File and original locations                                  | Clone size | Specific investigation and impact hypothesis                                                                                                                     |
| ---- | ------------------------------------------------------------ | ---------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A023 | `src/routes/common/helperFunctions.ts:174–189` and `222–237` |  55 tokens | Compare inputs, outputs, branching, defaults, null handling, side effects and all consumers. Determine whether both blocks implement the same invariant.         |
| A024 | `src/routes/common/helperFunctions.ts:378–400` and `452–474` | 112 tokens | Perform detailed semantic comparison of both blocks. Trace all call sites, state transitions, error paths and business requirements before proposing extraction. |
| A025 | `src/routes/common/helperFunctions.ts:431–441` and `489–499` |  50 tokens | Determine whether the similarity represents a reusable operation or separate business rules. Investigate relationships with A024.                                |

For each clone:

- Identify both enclosing symbols.
- Compare complete enclosing functions, not just the duplicated lines.
- Establish whether the duplication has a common reason to change.
- Identify every consuming route, component, utility and test.
- Identify whether consolidation would introduce circular dependencies.
- Identify whether a shared abstraction would reduce or increase coupling.
- Preserve argument contracts, return types, exceptions and side effects.
- Determine the minimum safe extraction boundary.
- Record whether the clone should be consolidated, retained or investigated
  further.

### F. Cross-route duplication

| Atom | Original clone locations                                                                      | Clone size | Specific investigation and impact hypothesis                                                                                                                       |
| ---- | --------------------------------------------------------------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A026 | `src/routes/services-we-offer/index.tsx:478–484` and `src/routes/help-guide/faqs.tsx:26–32`   |  56 tokens | Compare JSX, content, props, route context, links, styling and accessibility. Determine whether duplication represents shared presentation or independent content. |
| A027 | `src/routes/services-we-offer/index.tsx:479–484` and `src/routes/ta/preApplication.tsx:32–37` |  51 tokens | Investigate shared UI structure, route-specific requirements and links. Determine whether a common component or data structure is justified.                       |

A026 and A027 overlap in the services route.

Investigate the three affected routes as a connected clone family while
retaining independent decisions for both reported clone pairs.

Do not create two competing abstractions for overlapping code.

### G. Type Approval accessibility and wizard behaviour

| Atom | File and original location                             | Rule  | Specific investigation and impact hypothesis                                                                                                                                                             |
| ---- | ------------------------------------------------------ | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A028 | `src/routes/ta/pollUploadProgress.stories.tsx:46`      | S6819 | Determine whether the status element belongs to a test harness or represents production behaviour. Evaluate `<output>` semantics, accessible naming, live announcements, styling and role-based queries. |
| A029 | `src/routes/ta/TypeApprovalWizard.stories.tsx:524–526` | S9382 | Investigate ordered wizard interactions, prerequisites, form validity and state transitions.                                                                                                             |
| A030 | `src/routes/ta/TypeApprovalWizard.stories.tsx:527`     | S9382 | Establish dependencies on A029 and previous wizard interactions. Assess navigation, validation, persistence and assertion ordering.                                                                      |

Preserve existing Type Approval workflow requirements and accessible interaction
behaviour.

### H. Type Approval validation duplication

| Atom | File and original clone locations                   | Clone size | Specific investigation and impact hypothesis                                                                             |
| ---- | --------------------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------------------ |
| A031 | `src/routes/ta/validation.ts:63–69` and `73–81`     |  56 tokens | Compare validation requirements, accepted and rejected inputs, optionality and error messages.                           |
| A032 | `src/routes/ta/validation.ts:186–191` and `273–278` |  64 tokens | Identify equivalent and distinct schema behaviour, conditional requirements, dependencies and transformations.           |
| A033 | `src/routes/ta/validation.ts:192–198` and `278–283` |  58 tokens | Analyse validation conditions, field paths, defaults, nullability and error propagation.                                 |
| A034 | `src/routes/ta/validation.ts:198–204` and `283–288` |  59 tokens | Determine whether both blocks implement the same business rule and whether consolidation would alter schema composition. |

A032–A034 contain adjacent or overlapping clone boundaries.

Treat these as a related validation family, but retain independent evidence and
acceptance criteria for each atom.

For every validation clone, trace:

- Business requirements.
- Validation schema definitions.
- Schema composition and extensions.
- Form registration and resolver integration.
- Input transformations.
- Conditional field dependencies.
- Error messages and field paths.
- Validation execution order.
- Wizard progression.
- API payload construction.
- Backend validation contracts where available.
- Unit and interaction tests.

Do not consolidate validation rules solely because they currently contain
identical code.

Determine whether those rules have independent business ownership or independent
reasons to change.

### I. Storage and notification cache

| Atom | File and original location                     | Rule  | Specific investigation and impact hypothesis                                                                               |
| ---- | ---------------------------------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------- |
| A035 | `src/storage/notificationCache.stories.tsx:68` | S9382 | Investigate storage setup, cache reads or writes, iteration independence and test isolation.                               |
| A036 | `src/storage/notificationCache.stories.tsx:70` | S9382 | Establish dependencies on A035 and earlier iterations. Verify notification state, cache behaviour, assertions and cleanup. |

Explicitly investigate storage keys, cache invalidation, shared mutable state
and whether parallelisation would create races.

### J. Utility types, errors and prototype safety

| Atom | File and original location                                             | Rule  | Specific investigation and impact hypothesis                                                                                                                                  |
| ---- | ---------------------------------------------------------------------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A037 | `src/utils/index.ts:302`                                               | S4782 | Inspect the optional property or parameter, TypeScript configuration and exported type contract. Determine whether explicit undefined values are permitted.                   |
| A038 | `src/utils/index.ts:303`                                               | S4782 | Investigate independently from A037. Trace callers, object construction, assignments and public type compatibility.                                                           |
| A039 | `src/utils/UtilityEdgeCases.stories.tsx:32`                            | S7786 | Determine why a generic Error is created and how it is consumed. Evaluate whether changing it to TypeError would alter the test's intended error-handling coverage.           |
| A040 | `src/utils/UtilityEdgeCases.stories.tsx:67`                            | S9382 | Determine iteration independence, mock usage, shared fixtures and downstream utility assertions.                                                                              |
| A041 | `src/utils/UtilityEdgeCases.stories.tsx:143`                           | S6643 | Identify the exact String prototype operation, its intended purpose and potential global side effects. Investigate property descriptors, test isolation and alternatives.     |
| A042 | `src/utils/UtilityEdgeCases.stories.tsx:150`                           | S6643 | Determine whether this operation introduces, modifies or restores a prototype property. Establish its relationship with A041 and whether cleanup remains reliable on failure. |
| A043 | `src/validationSchemas/yupExtensions/StringExtensions.stories.tsx:112` | S9382 | Trace schema extensions, validation inputs, registration lifecycle and iteration independence. Assess downstream validation assertions and shared extension state.            |

For A037–A038, explicitly inspect `exactOptionalPropertyTypes`,
`strictNullChecks` and the effective TypeScript configuration.

Distinguish:

- A property that may be omitted.
- A required property that accepts undefined.
- An optional property that also explicitly accepts undefined.
- An optional function parameter.

Do not assume these contracts are interchangeable.

For A041–A042, prioritise avoiding global prototype mutation while preserving
the test's intended fault-injection or edge-case coverage.

Do not remove a restoration operation independently without understanding the
original mutation.

### K. Account contact regression tests

| Atom | File and original clone locations                                     | Clone size | Specific investigation and impact hypothesis                                                                                                                 |
| ---- | --------------------------------------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A044 | `tests/unit/routes/accountContactProps.test.ts:165–188` and `356–379` | 106 tokens | Compare test purpose, fixtures, setup, expected outcomes, business scenarios and assertion coverage.                                                         |
| A045 | `tests/unit/routes/accountContactProps.test.ts:175–188` and `269–282` |  53 tokens | Investigate partial overlap with A044. Determine whether parameterisation, a fixture factory or a small test helper can preserve independent test scenarios. |

For A044–A045:

- Trace the production account contact behaviour being tested.
- Identify the requirements protected by each test.
- Establish whether repeated assertions protect distinct regression scenarios.
- Preserve meaningful test names and failure messages.
- Preserve independent fixture state.
- Avoid shared mutable test objects.
- Do not delete tests merely because their implementations are similar.
- Preserve coverage of business rules and negative scenarios.

**Gate 1:** Every atom A001–A045 has been investigated or explicitly classified
as blocked, with no missing or silently discarded findings.

## 7. Phase 2 — Atomic investigation contract

For each of the 45 atoms, produce a separate investigation record using the
following structure.

### Atomic investigation record

**Identity**

- Atomic ID:
- Finding title:
- Diagnostic source:
- Rule ID:
- Original file and line range:
- Current file and line range:
- Enclosing symbol:
- Related atoms:

**Root cause**

- Existing implementation:
- Diagnostic trigger:
- Actual root cause:
- Rule applicability:
- Evidence that the diagnostic is valid or invalid:
- Evidence confidence:

**Current behavioural contract**

- Inputs and preconditions:
- Outputs and postconditions:
- State changes:
- Side effects:
- Error handling:
- Execution ordering:
- Business invariants:
- Accessibility requirements:
- Performance expectations:

**Upstream dependency analysis**

Identify each relevant upstream dependency:

- Calling functions.
- Imports and exports.
- Types and interfaces.
- Component props.
- Hooks and context providers.
- State and storage.
- Event sources.
- API contracts.
- Configuration.
- Business rules.
- Test fixtures and mocks.

**Downstream impact analysis**

Identify each affected downstream consumer:

- Functions and utilities.
- Components and routes.
- Hooks and providers.
- Validation schemas.
- State transitions.
- Persistence.
- Telemetry.
- API requests and responses.
- User workflows.
- Accessibility.
- Unit tests.
- Storybook stories.
- End-to-end tests.
- Coverage and governance artefacts.
- CI/CD quality gates.

**Remediation assessment**

- Option A: Minimal local correction.
- Option B: Behaviour-preserving structural refactor.
- Option C: Alternative implementation or retention of intentional behaviour.
- Advantages and disadvantages of each option.
- Architecture and complexity implications.
- Regression risks.
- Recommended approach.
- Evidence supporting the recommendation.
- Required approvals.

**Verification**

- Existing tests protecting behaviour.
- Missing regression tests.
- Proposed Gherkin scenarios.
- Required diagnostic commands.
- Required type-check commands.
- Required test commands.
- Baseline and expected result.
- Explicit acceptance criteria.

**Decision**

- Severity:
- Remediation priority:
- Confidence:
- Estimated blast radius:
- Dependencies on other atoms:
- Investigation status:
- Implementation readiness:

Every material assertion must reference source evidence.

Do not invent symbols, call sites, requirements or tests that have not been
observed.

## 8. Phase 3 — Upstream and downstream dependency mapping

Construct a dependency graph for each atom.

Trace relationships through:

1. Direct upstream dependencies.
2. Transitive upstream dependencies.
3. The affected code construct.
4. Direct downstream consumers.
5. Transitive downstream consumers.
6. Existing verification and governance controls.

Continue traversal until an evidenced dependency boundary is reached.

Do not impose an arbitrary one-level or two-level traversal limit.

Use a visited-node mechanism to avoid infinite traversal of circular
dependencies.

Investigate dynamic relationships where applicable, including:

- React context.
- Dependency injection.
- Dynamic imports.
- Barrel exports.
- Route registration.
- Event handlers.
- Storage keys.
- Schema composition.
- Test mocks.
- Module initialisation.
- Shared browser and process state.

For each dependency edge, record:

| Atom | Source symbol | Relationship | Target symbol | Direct/transitive | Evidence | Impact |
| ---- | ------------- | ------------ | ------------- | ----------------- | -------- | ------ |

Produce Mermaid dependency diagrams for significant dependency families.

Generate separate diagrams where combining everything would obscure the
relationships.

Every diagram must be supported by source evidence. Do not generate speculative
architecture diagrams presented as fact.

Where a dependency cannot be resolved, identify it as an unknown boundary and
record the associated risk.

**Gate 2:** Relevant direct and transitive dependencies have been mapped, and
unresolved boundaries are explicitly documented.

## 9. Phase 4 — Diagnostic-specific investigation protocols

### 9.1 S9382 — Unexpected await inside a loop

For all 22 asynchronous findings, classify the operation as:

| Classification | Meaning                                                                         |
| -------------- | ------------------------------------------------------------------------------- |
| Independent    | Iterations do not depend on shared mutable state, ordering or previous results. |
| Sequential     | Each iteration or operation depends on a preceding operation.                   |
| Mixed          | Some operations are independent while others require sequential execution.      |
| Unknown        | Available evidence cannot establish safe execution semantics.                   |

Investigate:

- Data dependencies between iterations.
- Control-flow dependencies.
- Shared mutable state.
- React rendering and state updates.
- DOM interaction order.
- `userEvent` interactions.
- Mock call ordering.
- `waitFor` behaviour.
- Storage reads and writes.
- Timer dependencies.
- Error propagation.
- Short-circuit behaviour.
- Cleanup.
- Resource limits.

Evaluate these remediation options where applicable:

- `Promise.all()` for genuinely independent operations.
- Bounded concurrency for independent operations with resource constraints.
- Explicit sequential interaction orchestration.
- Independently parameterised test cases.
- A meaningful reusable workflow helper.
- Retention of required sequential execution with an evidenced
  scanner-governance decision.

Do not:

- Parallelise dependent browser interactions.
- Introduce overlapping updates to shared React state.
- Introduce `forEach(async ...)` as a substitute for awaited execution.
- Hide the warning inside an artificial wrapper solely to evade analysis.
- Replace deterministic sequencing with arbitrary timeouts.
- Change fail-fast semantics without justification.
- Assume parallel execution is safe because the operations appear syntactically
  similar.

If no compliant behaviour-preserving remediation exists, record an unresolved
scanner-governance decision.

### 9.2 jscpd — Duplicate code

For all 11 unique clone pairs, classify duplication as:

- Semantic duplication.
- Structural duplication.
- Accidental duplication.
- Intentional independent business rules.
- Repeated test setup.
- Repeated test assertions.
- Generated or externally owned duplication.

Evaluate the complete enclosing functions, components, schemas or tests.

Compare:

- Inputs.
- Outputs.
- Preconditions.
- Postconditions.
- Branches.
- Side effects.
- Exceptions.
- Execution order.
- Business ownership.
- Reasons to change.

Select an abstraction only where the resulting code is simpler, cohesive and
behaviourally equivalent.

Measure the baseline and expected improvement using identical jscpd
configuration and scope.

Do not optimise duplication percentage at the expense of architecture or
correctness.

### 9.3 S7761 — Dataset access

Establish the exact attribute being accessed.

Determine whether it is a valid custom `data-*` attribute with a corresponding
dataset property.

Verify:

- Attribute-name conversion.
- Missing attribute behaviour.
- Empty-string values.
- Attribute presence.
- Null versus undefined semantics.
- Element types and type narrowing.
- Prototype-safe membership checks.

For `hasAttribute()` replacements, preserve attribute-presence semantics.

For `getAttribute()` replacements, preserve missing-value semantics or identify
every affected consumer.

Do not replace a presence check with a truthiness check.

Do not introduce a type assertion merely to access `dataset`.

### 9.4 S3863 — Duplicate imports

Inspect both affected import declarations and their imported symbols.

Determine:

- Value versus type-only imports.
- Aliases.
- Module side effects.
- TypeScript module syntax settings.
- Import ordering requirements.

Evaluate consolidation using a single import declaration with inline type
modifiers where supported by the project.

Verify that module initialisation and runtime exports remain unchanged.

### 9.5 S4782 — Redundant undefined or optional modifier

Inspect the effective compiler options.

Determine whether removing `undefined` or removing `?` would change:

- Property omission.
- Explicit undefined assignment.
- Required property checks.
- Object assignability.
- Function signatures.
- Exported types.
- API or form contracts.

Require compile-time regression scenarios where a type contract is affected.

Select the correction that preserves the intended contract, not necessarily the
first scanner suggestion.

### 9.6 S6643 — String prototype mutation

Investigate the exact global mutation and its purpose.

Trace:

- Module-level state.
- Shared JavaScript runtime.
- Test worker isolation.
- Other stories and tests.
- Property descriptors.
- Setup and teardown.
- Restoration after exceptions.
- Parallel test execution.
- Production consumers of the affected String member.

Evaluate alternatives such as:

- Explicit dependency injection where justified.
- Local test doubles.
- Testing through an existing public boundary.
- Isolated fixtures.
- Mocking an application-owned dependency.
- A genuinely isolated test environment where supported.

Preserve the original behavioural objective of the test.

Do not replace global mutation with another equally unsafe global mutation
merely to remove the diagnostic.

### 9.7 S7786 — Error specificity

Determine whether the error is:

- A real application exception.
- A synthetic test fixture.
- An input to an `instanceof` check.
- A mock rejection.
- Part of a generic error-handling scenario.

Evaluate whether TypeError accurately represents the intended failure.

Trace downstream:

- Exception handlers.
- `instanceof` checks.
- Error messages.
- Error boundaries.
- Logging and telemetry.
- Test assertions.

Do not change the test to cover a different error path unintentionally.

### 9.8 S8786 — Regex performance

Inspect the complete Python regex and matching operation.

Analyse:

- Nested or overlapping repetition.
- Ambiguous alternatives.
- Backtracking.
- Anchoring.
- Greedy and lazy quantifiers.
- Input length constraints.
- Input provenance.
- Worst-case execution behaviour.

Evaluate simpler regex structures or non-regex parsing where appropriate.

Establish behavioural equivalence using:

- Valid input cases.
- Invalid input cases.
- Empty inputs.
- Boundary conditions.
- Long inputs.
- Bounded adversarial inputs.
- Existing topology extraction fixtures.

Use controlled, time-bounded performance verification.

Record before-and-after performance evidence without running unbounded stress
tests.

Preserve Python 3.14 compatibility and topology extraction accuracy.

### 9.9 S6819 — Semantic status element

Determine whether the element represents a calculation result, dynamic status
message, progress information or test harness output.

Evaluate whether `<output>` is semantically appropriate.

Verify:

- Accessible role.
- Accessible name.
- Live-region behaviour.
- Announcement behaviour.
- DOM structure.
- CSS selectors.
- React component props.
- Storybook role-based queries.
- Accessibility regression tests.

Do not assume changing the HTML element automatically improves accessibility.

Record any verification requiring a real browser or assistive technology.

### 9.10 MD041 — First-line heading

Inspect the agent definition's YAML frontmatter and the Markdown body.

Determine:

- Whether frontmatter is required.
- How the agent loader interprets the file.
- Whether markdownlint recognises the frontmatter configuration.
- Whether a body-level H1 is valid.
- Whether changing the file structure would alter agent discovery or
  instructions.

Preserve all agent metadata and behaviour.

Do not place a Markdown heading before required YAML frontmatter.

### 9.11 CSS unknown property — speak

Determine:

- Whether the stylesheet is generated or manually maintained.
- The purpose and provenance of the `speak` declaration.
- The applicable browser and CSS validation support.
- Whether the declaration has observable effects.
- Whether removing it changes icon-font accessibility.
- Whether a source generator must be corrected instead of its output.

Do not replace it with another CSS speech property without establishing semantic
equivalence.

Trace the complete icon-font consumption path and verify accessibility
independently of the CSS warning.

**Gate 3:** All rule-specific investigations are complete, and each recommended
remediation preserves the established behavioural contract or identifies an
explicitly required behavioural correction.

## 10. Phase 5 — Cross-issue impact and remediation dependencies

Build a cross-issue dependency matrix.

At minimum, investigate these potential relationships:

| Investigation family             | Atoms     | Relationship to establish                                    |
| -------------------------------- | --------- | ------------------------------------------------------------ |
| Pagination interaction sequence  | A007–A008 | Ordered actions and assertions                               |
| Accept Quote persistence         | A013–A016 | Shared lifecycle and storage dependencies                    |
| Shared helper functions          | A017–A025 | Test behaviour and production refactoring                    |
| Cross-route duplication          | A026–A027 | Overlapping clone boundaries                                 |
| Type Approval wizard             | A028–A034 | Accessibility, state progression and validation rules        |
| Notification cache               | A035–A036 | Shared state and cache ordering                              |
| Utility contracts                | A037–A043 | Type safety, errors, asynchronous tests and runtime mutation |
| Account contact regression tests | A044–A045 | Overlapping test clone families                              |

These are candidate relationships, not confirmed dependencies.

Identify:

- Independent tasks.
- Tasks that must be executed sequentially.
- Tasks that can safely be investigated concurrently.
- Tasks requiring prerequisite regression tests.
- Shared abstractions affecting multiple atoms.
- Overlapping source edits.
- Conflicting remediation proposals.
- Circular dependencies.
- Governance approval requirements.

Establish a remediation dependency graph and an executable order based on the
discovered relationships.

Where a shared change resolves multiple diagnostics, create one implementation
task linked to every affected atomic investigation.

Do not count the same remediation multiple times.

## 11. Phase 6 — Regression and behavioural parity strategy

For each proposed remediation, establish the evidence required to prove
equivalence between the original and proposed implementation.

Assess applicable:

- Functional behaviour.
- Type contracts.
- Business validation.
- State transitions.
- Navigation.
- Persistence.
- Error handling.
- Side effects.
- Accessibility.
- Security.
- Performance.
- Test determinism.

Create BDD scenarios using Gherkin.

Every scenario must contain:

- Unique scenario identifier.
- Related atomic ID.
- Business or technical requirement.
- Given precondition.
- When operation.
- Then observable result.
- Relevant test implementation location.

Example:

Feature: Preserve sequential Storybook interaction behaviour

Scenario: A subsequent interaction depends on the preceding state transition

    Given a component is rendered with its required initial state

    When the first interaction completes

    And the component reflects the expected state transition

    And the dependent interaction is executed

    Then the final observable behaviour matches the existing contract

    And no race condition or unintended state update occurs

The example is illustrative. Generate actual scenarios using observed
implementation behaviour.

Apply RED–GREEN–REFACTOR principles to the eventual implementation plan.

Where existing behaviour is insufficiently protected, schedule characterisation
tests before structural refactoring.

Do not use coverage percentages as the sole evidence of behavioural correctness.

## 12. Phase 7 — Sequential remediation plan

Produce an atomic implementation plan.

Every implementation task must include:

| Field                 | Required content                             |
| --------------------- | -------------------------------------------- |
| Task ID               | Unique implementation identifier             |
| Related atoms         | All investigation IDs addressed              |
| Objective             | Specific expected engineering improvement    |
| Root cause            | Confirmed reason for the finding             |
| Files and symbols     | Authorised proposed edit locations           |
| Prerequisites         | Tasks or approvals required first            |
| Upstream dependencies | Affected inputs and dependency contracts     |
| Downstream impacts    | Consumers and behavioural consequences       |
| Proposed change       | Minimum safe implementation                  |
| Alternatives          | Evaluated approaches and rejection rationale |
| Expected outcome      | Observable result                            |
| Baseline              | Current verified behaviour and diagnostics   |
| Target                | Expected behaviour and diagnostic result     |
| Regression tests      | Existing and proposed tests                  |
| Verification commands | Exact repository-supported commands          |
| Rollback              | Safe restoration strategy                    |
| Acceptance criteria   | Measurable pass conditions                   |
| Risk                  | Severity, likelihood and blast radius        |
| Approval              | Required decision or owner                   |
| Status                | Current readiness                            |

Sequence tasks using the confirmed dependency graph.

Prefer this ordering where dependencies permit:

1. Establish missing characterisation tests.
2. Address genuine security and global-state risks.
3. Protect asynchronous interaction semantics.
4. Resolve production type and DOM contracts.
5. Resolve shared helper function duplication.
6. Resolve business validation duplication.
7. Resolve overlapping route duplication.
8. Resolve test duplication.
9. Resolve isolated documentation, import and CSS diagnostics.
10. Execute aggregate regression verification.

This ordering is provisional. Override it where confirmed dependencies require a
different sequence and document the reason.

**Gate 4:** The remediation plan contains sufficient evidence, scope,
dependencies, acceptance criteria and rollback instructions for controlled
implementation.

## 13. Phase 8 — Devil’s Advocate independent review

The Devil’s Advocate must challenge every investigation family.

Explicitly investigate whether the proposed plan:

- Removes warnings without resolving root causes.
- Introduces race conditions.
- Assumes independence without evidence.
- Changes the meaning of TypeScript optional properties.
- Breaks API or validation contracts.
- Couples independent business rules.
- Introduces premature abstractions.
- Reduces meaningful test coverage.
- Weakens assertions.
- Introduces global state pollution.
- Changes error-classification behaviour.
- Reduces accessibility.
- Introduces performance regressions.
- Creates circular dependencies.
- Modifies unrelated or governed files.
- Uses unsupported assumptions.
- Claims tests have passed without execution evidence.
- Conceals incomplete investigations.

For every challenged recommendation, record the objection, supporting evidence,
severity, proposed correction and resolution.

Do not approve a plan while critical or high-risk findings remain unresolved.

## 14. Quality assessment rubric

Freeze this rubric before scoring.

| Assessment category                           | Maximum score |
| --------------------------------------------- | ------------: |
| Diagnostic reconciliation and completeness    |            10 |
| Atomic root cause analysis                    |            15 |
| Upstream dependency mapping                   |            10 |
| Downstream impact analysis                    |            10 |
| Behavioural parity and business requirements  |            15 |
| Remediation correctness and alternatives      |            10 |
| Regression and testing strategy               |            10 |
| Security, performance and accessibility       |             8 |
| Sequential planning and dependency management |             7 |
| Evidence quality and governance               |             5 |
| **Total**                                     |       **100** |

Minimum acceptance score: **96/100**.

Conduct a maximum of three assessment and optimisation iterations.

For each iteration:

1. Score against the unchanged rubric.
2. Identify deductions and supporting evidence.
3. Correct substantive investigation or planning weaknesses.
4. Reassess affected findings.
5. Record the resulting score.

Do not increase scores without demonstrable improvements.

Do not treat repeated iterations as evidence of correctness.

### Mandatory acceptance gates

Regardless of numerical score, the plan cannot be marked READY if:

- Any of the 45 atoms is unaccounted for.
- A material dependency remains unexplored without a documented boundary.
- A critical or high-risk finding is unresolved.
- A proposed change lacks adequate behavioural verification.
- Existing coverage thresholds would be weakened.
- Required evidence has been fabricated.
- A required approval remains outstanding.
- A proposed remediation relies on an unjustified suppression.
- Implementation scope or rollback instructions are missing.

If the acceptance score cannot be reached within three iterations, report the
actual score and remaining blockers.

## 15. Required deliverables

Produce the following seven artefacts.

### Artefact 1 — Executive investigation summary

Include diagnostic counts, findings by category, risk distribution, significant
dependencies, major blockers and the overall readiness decision.

### Artefact 2 — Atomic investigation register

Include all 45 atomic investigation records using the contract defined in
Section 7.

Preserve traceability to all 55 unique reported diagnostic locations.

### Artefact 3 — Dependency impact matrix

Include direct and transitive upstream dependencies, downstream consumers,
source evidence and dependency diagrams.

### Artefact 4 — Remediation decision register

Include remediation alternatives, recommended decisions, retained intentional
behaviour, scanner limitations and outstanding approvals.

### Artefact 5 — Sequential implementation plan

Include the dependency-ordered implementation tasks defined in Section 12.

### Artefact 6 — Regression and verification matrix

Use the following structure:

| Atom | Requirement | Behavioural invariant | Existing test | Proposed test | Verification command | Expected result | Evidence |
| ---- | ----------- | --------------------- | ------------- | ------------- | -------------------- | --------------- | -------- |

Include all relevant linting, type-checking, unit testing, Storybook,
accessibility, performance, coverage and governance requirements.

### Artefact 7 — Devil’s Advocate assessment

Include the frozen rubric, actual scores, deductions, optimisation history,
remaining risks and readiness decision.

## 16. Status and evidence classification

Use the following investigation statuses:

| Status         | Definition                                                                   |
| -------------- | ---------------------------------------------------------------------------- |
| CONFIRMED      | Root cause and impact are established through evidence.                      |
| INTENTIONAL    | Existing behaviour is justified and evidenced.                               |
| FALSE POSITIVE | Evidence establishes that the scanner finding does not apply.                |
| STALE          | The diagnostic cannot be reproduced because the relevant source has changed. |
| PARTIAL        | Some evidence exists, but investigation remains incomplete.                  |
| BLOCKED        | Missing source, dependency, tool or approval prevents investigation.         |
| UNRECONCILED   | Conflicting evidence prevents a reliable conclusion.                         |

Maintain a separate remediation readiness status:

- READY
- PARTIAL
- BLOCKED

Use evidence classifications:

| Evidence level | Definition                                                              |
| -------------- | ----------------------------------------------------------------------- |
| E0             | No supporting evidence                                                  |
| E1             | Supplied diagnostic record                                              |
| E2             | Direct source-code inspection                                           |
| E3             | Verified source dependency and behavioural contract                     |
| E4             | Reproducible execution or test evidence                                 |
| E5             | Independently reviewed evidence with successful applicable verification |

Do not label a proposed remediation as implemented or verified.

## 17. Final acceptance criteria

The investigation is complete only when:

- All 58 raw diagnostics have been reconciled.
- All 55 unique diagnostic locations have been accounted for.
- All 45 atomic investigations have an evidenced disposition.
- Upstream and downstream impacts are mapped.
- Actual and hypothetical impacts are clearly distinguished.
- Remediation alternatives have been evaluated.
- Behavioural invariants and regression requirements are defined.
- Remediation tasks are dependency-ordered.
- Outstanding blockers and approvals are documented.
- The Devil’s Advocate score is at least 96/100.
- All mandatory readiness gates are satisfied.

Otherwise, report the investigation as PARTIAL or BLOCKED.

## 18. Final reporting format

Conclude with:

| Measure                         | Result                    |
| ------------------------------- | ------------------------- |
| Raw diagnostic records          | 58                        |
| Unique reported locations       | 55                        |
| Atomic investigations expected  | 45                        |
| Atomic investigations completed | Actual result             |
| Confirmed defects               | Actual result             |
| Intentional behaviours          | Actual result             |
| False positives                 | Actual result             |
| Stale diagnostics               | Actual result             |
| Partial investigations          | Actual result             |
| Blocked investigations          | Actual result             |
| Unreconciled investigations     | Actual result             |
| Proposed implementation tasks   | Actual result             |
| Critical unresolved risks       | Actual result             |
| High unresolved risks           | Actual result             |
| Devil’s Advocate score          | Actual score / 100        |
| Optimisation iterations         | Actual result / 3         |
| Source modifications performed  | None                      |
| Final decision                  | READY / PARTIAL / BLOCKED |

Finish with the exact recommended next action and any approvals required.

Do not implement changes until the investigation and remediation plan have been
reviewed and explicitly approved.

**Begin with Phase 0. Execute each investigation phase sequentially and maintain
traceability throughout the workflow.**

Recommended investigation priorities I would pay particular attention to the
following five investigation families before approving implementation.

1. String prototype mutation — A041–A042

Global prototype changes can affect otherwise unrelated stories and tests.
Establish whether the two diagnostics represent a mutation and its corresponding
restoration before changing either operation.

1. Regex performance — A002

Establish the actual worst-case performance and whether a simpler implementation
can preserve topology extraction accuracy.

1. Asynchronous execution — 22 atoms

This represents approximately 49% of the investigation. Many of these may
require intentional sequential execution. The agent must prove independence
before introducing concurrency.

1. Type Approval validation — A031–A034

These findings could affect business rules and application eligibility.
Characterisation tests should precede any schema consolidation.

1. Shared helper functions — A017–A025

Investigate the production helpers and their Storybook tests together. Changing
test execution semantics while simultaneously refactoring the underlying helpers
could make regressions harder to detect.
