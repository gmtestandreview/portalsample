---
name: oo-component-documentation
description: >-
  Create or update technical documentation for an object-oriented component from
  its source code. Use when a component needs new design documentation or its
  existing component documentation needs refreshing; not for general project or
  API reference documentation.
---

# OO Component Documentation

Create or refresh component documentation grounded in the current
implementation. Use the existing documentation as the update target when one is
supplied.

## Select the workflow

- **Update** when the user provides an existing component document or asks to
  refresh one. Read it first and follow
  [update mode](references/update-mode.md).
- **Create** when the user provides a component source path or asks for new
  documentation from code. Follow [create mode](references/create-mode.md).
- If both source and documentation are provided, update the supplied document
  using the source as the authority for current behavior.
- Infer the mode from a clear path or request. Ask for the missing path only
  when the intended source or output cannot be determined safely.

## Analyze and write

1. Identify the component boundary, responsibilities, collaborators, and public
   surface. Inspect the relevant source and nearby files needed to verify them.
2. Describe classes, interfaces, inheritance, composition, dependencies, data
   flow, initialization, and lifecycle only where present and relevant. For
   public APIs, capture supported parameters, return values, async behavior, and
   exceptions.
3. Ground APIs, examples, quality attributes, and architectural claims in
   source, configuration, tests, or clearly labelled assumptions. Do not infer
   unsupported performance, security, reliability, or failure behavior.
4. Use [the documentation template](assets/documentation-template.md) as an
   adaptable checklist. Include sections, tables, examples, and Mermaid diagrams
   when they clarify this component; omit inapplicable material instead of
   filling it with placeholders.
5. Use C4, Arc42, and IEEE 1016 as organizing references where useful. Do not
   claim formal conformance unless it has been assessed.
6. Match language-specific details to the implementation: .NET configuration,
   dependency injection and disposal; Java framework and packaging conventions;
   TypeScript/JavaScript modules, types and runtime boundaries; or Python
   packages, environments and type hints.
7. If evidence is incomplete, state what could not be verified and avoid
   guessing.

## Output and completion

- In create mode, save as `docs/components/[component-name]-documentation.md`.
  Set `component_path` to the supplied source path and `date_created` to the
  current date. Add optional metadata only when reliably known.
- In update mode, edit the supplied document, preserve `date_created`, and set
  `last_updated` to the current date. Keep accurate ownership and version
  metadata; revise it only when evidence supports the change.
- Keep useful existing organization and terminology. Update stale interfaces,
  dependencies, examples, diagrams, and migration notes when evidence shows a
  change.
- Finish when the document explains the component's purpose and relevant design,
  interfaces, implementation, usage, and references; examples and diagrams match
  the implementation; and unknowns are explicit. Do not force every topic when
  it does not apply.

## If blocked

- If a path is missing, say whether the missing input is source code or an
  existing documentation target.
- If no relevant source is found, describe the evidence gap and suggest likely
  locations to inspect next.
- If source access is incomplete, continue with available evidence and label
  unsupported areas. Document non-standard architecture as implemented rather
  than forcing a generic pattern.
