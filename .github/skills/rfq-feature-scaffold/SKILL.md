---
name: rfq-feature-scaffold
description:
  Scaffold a new multi-step route module for the NMI portal following the
  requestForQuote pattern. Creates the folder, index component, step
  component(s), props file(s), validation schema, and registers the route in the
  React Router route configuration with its appropriate layout.
disable-model-invocation: true
argument-hint:
  'Feature name (PascalCase), URL path, API client class name, and whether it
  uses a wizard form or a single page'
---

# Scaffold a New Route Module

You are scaffolding a new route module for the NMI Customer Portal. Follow the
current React Router route-module patterns in
[`ClientApp/src/routes/requestForQuote/`](../../../ClientApp/src/routes/requestForQuote/)
and the route configuration in `ClientApp/src/routes.ts` — do not copy the
retired Formik patterns from older migration material.

## Inputs

The user will provide (ask if any are missing):

| Input                                         | Example                                                                                                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Feature name** (PascalCase)                 | `AccreditationRequest`                                                                                                                                       |
| **URL path** (kebab-case)                     | `/accreditation-request/:id/*`                                                                                                                               |
| **API client class** from `web-api-client.ts` | `AccreditationRequestClient`                                                                                                                                 |
| **Form style**                                | `wizard` (multi-step) or `single` (one-step workflow)                                                                                                        |
| **Steps** (wizard only)                       | comma-separated **DTO names** from `web-api-client.ts`, e.g. `OrganisationAndContact,InstrumentAndRequest` — step file names are derived directly from these |
| **Success path** (optional)                   | URL for post-submit redirect, e.g. `/accreditation-request-success/:id` — defaults to `/<url-path-base>-success/:id`                                         |
| **Suppress header/footer?**                   | `yes` (use the authenticated headerless route layout) or `no`                                                                                                |

---

## Step 1 — Discover existing types

Before generating any code:

1. Search `ClientApp/src/api/web-api-client.ts` for the named API client class
   and the DTO types it uses.
2. Read `ClientApp/src/routes/requestForQuote/validation.ts` to confirm the Yup
   extension import pattern.
3. Read `ClientApp/src/routes/requestForQuote/index.tsx` to confirm the RHF
   wizard wiring pattern.
4. Read `ClientApp/src/routes.ts` and the relevant route layout under
   `ClientApp/src/frameworkRoutes/` to confirm route registration and whether
   the route should include the main header and footer.

---

## Step 2 — Generate files

Create all files inside `ClientApp/src/routes/<featureNameCamelCase>/`.

### `validation.ts`

```ts
import * as yup from 'yup';
import '../../validationSchemas/yupExtensions';          // ← required side-effect
import type { Validation } from '../../components/forms/types';
import type { <StepDto> } from '../../api/web-api-client';

export const <stepName>SubmitValidation = yup.object<Validation<<StepDto>>>({
    // TODO: add field rules using .label(), .required(), .maxLength(), .allowedFormat() etc.
});

export const <stepName>SaveValidation = yup.object<Validation<<StepDto>>>({
    // TODO: softer save-draft rules
});
```

### Naming rule — always derive from the DTO name

The DTO name provided in the **Steps** input directly controls every file name
for that step:

| DTO name                 | Component file               | Props file                       |
| ------------------------ | ---------------------------- | -------------------------------- |
| `OrganisationAndContact` | `organisationAndContact.tsx` | `organisationAndContactProps.ts` |
| `InstrumentAndRequest`   | `instrumentAndRequest.tsx`   | `instrumentAndRequestProps.ts`   |

Do **not** invent step names. If a DTO name cannot be found in
`web-api-client.ts`, stop and ask the user to correct it.

### `<DtoName>Props.ts` (one per step)

Mirror the shape of
`ClientApp/src/routes/requestForQuote/organisationAndContactProps.ts`:

- Import `AccountInfo`, `IPublicClientApplication` from `@azure/msal-browser`
- Use the current silent-token helper from `../../authentication/silentRequest`
- Import `WizardStepProps`, `WizardFormStepValues` from wizard types
- Build and export the step props using a factory that supplies
  `loadStepValues`, `onSaveAndNext`, `onSaveAndExit`, `validateHard`, and
  `validateSoft` as needed. Call the API client with a silent MSAL token.

### `<DtoName>.tsx` (one per step, camelCase filename)

Mirror `ClientApp/src/routes/requestForQuote/organisationAndContact.tsx`:

- Read form state with React Hook Form APIs such as `useWatch` or
  `useFormContext`; use the existing `Rhf*` input components and
  `RhfHidableField` where appropriate.
- Access account state through hooks from `../../authentication/hooks`; do not
  import the context directly.

### `index.tsx`

**Wizard form style** — mirror `ClientApp/src/routes/requestForQuote/index.tsx`:

- `useMsal`, `useNavigate`, `useParams` at the top
- `useBodyClass('wizard')`
- `WizardFormProps` with `locationOnCompletion` set to the **success path**
  (e.g. `` `/accreditation-request-success/${id}` ``),
  `lastStepNextButtonTitle`, `canSaveDraft`
- Render the route with `RhfWizardForm` and one `<WizardStep>` per step,
  spreading each step props factory result onto its `<WizardStep>`.
- Loading guard: render `<BlockUISpinner>` until step statuses are loaded
- Handle API errors using the existing route pattern and `AppLogger`.

**Single-step style** — mirror `ClientApp/src/routes/account/create/index.tsx`:

- Use `RhfSingleStepWizard`, passing the wizard options through `wizard`, the
  step props through `step`, and the step component as its child.
- Use one step status and the same RHF validation and save/submit handlers as a
  multi-step wizard.

---

## Step 3 — Register the route in `routes.ts`

Add the route module to `ClientApp/src/routes.ts` with the existing `route()`
helper. Place it inside the appropriate public, authenticated, or authenticated
headerless `layout()` group:

```tsx
layout('./frameworkRoutes/authenticatedHeaderlessLayout.tsx', [
  route('<url-path>', './routes/<featureNameCamelCase>/index.tsx'),
]),
```

Use the authenticated headerless layout for workflows that suppress the main
header and footer. The route layout owns the `AuthenticatedElement` wrapper; do
not add another guard inside the route module. Route patterns in `routes.ts`
omit the leading slash used in browser URLs.

---

## Step 4 — Validation checks

After generating all files, verify:

1. **Yup side-effect import** — `import '../../validationSchemas/yupExtensions'`
   is present in `validation.ts`.
2. **No `process.env`** — handwritten browser code uses `env` from `../../env`.
3. **No direct `AccountContext` import** — account state is accessed through
   hooks from `../../authentication/hooks`.
4. **Route registered** — the route is present in the correct layout group in
   `ClientApp/src/routes.ts`.
5. **Types exist** — every DTO and client class referenced actually exists in
   `web-api-client.ts`.
6. **Step file names match DTOs** — each `<DtoName>Props.ts` and `<dtoName>.tsx`
   filename is the exact camelCase of the DTO name provided; no invented names.
7. **Success route registered** — the success route is present in
   `ClientApp/src/routes.ts`.
8. **`locationOnCompletion` matches success path** — the value in
   `WizardFormProps` matches the success route path registered in
   `ClientApp/src/routes.ts`.

---

## Output

Report a table of created/modified files and which validation checks passed.
Flag any check that could not be confirmed statically (e.g. "DTO type not found
in web-api-client.ts — review before using").
