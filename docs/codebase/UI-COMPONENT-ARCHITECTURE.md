# UI Component Architecture — React Aria and Native Web Standards

## Mandatory architectural requirements

- React Aria Components is the preferred foundation for accessible interactive
  components.
- Reuse existing governed NMI components before introducing new component
  implementations.
- Use semantic HTML for structural and presentational content.
- Use native CSS Grid and Flexbox for responsive layouts.
- Do not introduce new React Bootstrap or Bootstrap dependencies.
- Do not import third-party internal implementation types.
- Use public React and React Aria TypeScript contracts.
- Preserve existing React Hook Form state, validation and submission contracts.
- Preserve numeric precision, nullability and API serialization.
- Use React 19 ref-as-prop where React 19 is the supported runtime baseline.
- Do not introduce redundant forwarding wrappers or unnecessary polymorphic
  abstractions.
- Do not recreate Bootstrap's layout and styling framework using custom React
  components.

## Migration requirements

- Identify all upstream and downstream dependencies before changing a component.
- Establish behavioural parity through approved regression scenarios.
- Preserve event semantics, focus management, accessible names, keyboard
  interaction and form behaviour.
- Preserve business rules, authorization checks, routing and API contracts.
- Update component documentation, Storybook stories, tests and governance
  manifests within the same migration work package.
- Remove obsolete imports, mocks, styles, types and dead code.
- Maintain existing quality and coverage thresholds.
- Do not introduce suppressions to bypass linting, type-checking, testing or
  accessibility failures.
- Verify all applicable WCAG 2.2 Level A and AA criteria through automated and
  manual testing.

## Definition of done

A component migration is complete only when its implementation, upstream
dependencies, downstream consumers, tests, accessibility evidence and
documentation have been reconciled. Removing an import alone does not constitute
a completed migration.
