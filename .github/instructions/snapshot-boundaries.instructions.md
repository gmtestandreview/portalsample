---
description:
  'Edit boundaries for the portal source-map capture snapshot. Use when editing
  application source, styles or generated clients under ClientApp.'
applyTo: 'ClientApp/**/*.{ts,tsx,js,jsx,scss,css}'
---

# Source-map snapshot boundaries

This workspace is a source-map capture of `portal.measurement.gov.au`. It has a
root `package.json` with runnable validation scripts; run commands from the
repository or worktree root with `npm`. [AGENTS.md](../../AGENTS.md) is the
canonical policy; this file restates the edit boundaries for path-scoped
loading.

## Hard rules

- **Never edit** `ClientApp/src/api/web-api-client.ts` (NSwag-generated).
  Regenerate it from its source instead; see
  `docs/architecture/nswag-regeneration.md`. The only exception is an explicit
  snapshot-repair task where the generator or upstream source is unavailable.
- **Do not hand-edit generated or vendored output.** If such a file appears
  (compiled bundles, captured `main.*` assets, downloaded source-map files, or
  vendored third-party code), stop and fix the authoritative source, or confirm
  with the user.
- **Do not invent build or test scripts.** Use the existing `npm run` scripts
  listed in `docs/agent-instructions/verification.md`.

## Safe edit targets

```text
ClientApp/src/**/*.ts
ClientApp/src/**/*.tsx
ClientApp/src/styles/**/*.scss
```

If a file you are asked to edit falls outside these paths, pause and confirm
with the user before proceeding.
