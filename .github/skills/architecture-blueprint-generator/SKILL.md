---
name: architecture-blueprint-generator
description: >-
  Creates an evidence-based architecture blueprint for an existing codebase. Use
  when asked to map, document, or generate an architecture overview of a
  repository, including its technologies, boundaries, dependencies, data flows,
  and operating patterns. Not for designing a new system or feature, auditing
  architecture health, or reviewing a proposed design; use the relevant
  architecture-design, architecture-audit, or architecture-review skill.
---

# Architecture Blueprint Generator

## Objective and scope

Create or update Project_Architecture_Blueprint.md (or the filename the user
specifies) to explain how the existing system is structured and how its major
parts work together. Treat the repository as the source of truth. Describe
observed architecture; do not redesign it, score its quality, or invent the
reasons behind decisions.

Use this skill for an as-built architecture reference. Route new-system or
feature design to architecture-design, whole-system health assessment to
architecture-audit, and assessment of a proposal or significant change to
architecture-review. If the request combines these goals, complete only the
blueprint portion and identify the additional work separately.

## Workflow

1. **Set scope.** Confirm the repository and requested focus. Match detail to
   system size and user need; cover major boundaries and representative flows,
   not every file. Respect repository instructions and avoid exposing secrets or
   sensitive configuration values.
2. **Establish the stack and runtime.** Inspect manifests, entry points, build
   and deployment configuration, and authoritative architecture documentation.
   Confirm framework and version claims from project files. Use source and
   configuration as primary evidence; use tests and documentation to explain
   intended contracts, and call out conflicts with implementation.
3. **Trace the system.** Follow representative execution and dependencies to
   map:
   - major applications, modules, layers, and ownership boundaries;
   - dependency directions, interfaces, and important external integrations;
   - key request, event, and data flows, including persistence where present;
   - relevant authentication, authorization, validation, error handling,
     logging, configuration, and state-management patterns;
   - test boundaries and deployment/runtime topology when evidenced.
4. **Name patterns carefully.** Describe concrete structures first. Use
   architectural pattern names only when supported by evidence. Distinguish
   explicit conventions from inferred patterns, and label undocumented intent,
   unknowns, and incomplete areas rather than guessing.
5. **Show the architecture.** Include a small Mermaid context, component, or
   flow diagram when it clarifies real relationships. Keep every edge grounded
   in inspected code or configuration. If a diagram would add little value,
   explain the relationships in prose.
6. **Write the blueprint.** Organize it around the reader's needs. Include:
   - purpose, scope, and generation date;
   - technology stack and application/runtime entry points;
   - system boundaries, major components, responsibilities, and dependencies;
   - representative data or request flows and external integrations;
   - applicable cross-cutting, testing, and deployment patterns;
   - extension conventions evidenced by existing code;
   - known gaps, conflicts, assumptions, and source references.

   Omit sections that do not apply instead of filling them with generic advice.
   Keep future recommendations separate from the description of current
   behavior. Do not invent ADRs, rationale, templates, service patterns, or
   technology-specific details that the repository does not support.

7. **Check the result.** Verify that important claims and diagram edges have
   source references, that references point to inspected files, and that the
   document distinguishes facts, inferences, and unknowns. Ensure no sensitive
   values were copied into the blueprint. Report what was examined and any
   important areas that could not be verified.

## Evidence standard

Use repository-relative paths and line numbers for material architecture claims
where available. Cite the smallest useful evidence. If line numbers cannot be
established, cite the file and describe the evidence precisely. Do not claim
exhaustive coverage unless the inspected scope supports it.

## Output

Write the blueprint at the user-specified location, or at the repository root as
Project_Architecture_Blueprint.md. Summarize its scope, key findings, source
areas examined, and unresolved evidence gaps. If the repository is unavailable,
ask for access or the relevant files; do not produce a codebase-specific
blueprint from assumptions.
