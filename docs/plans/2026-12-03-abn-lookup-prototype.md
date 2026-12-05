# Implementation Plan: ABN Lookup Prototype

## Overview

Build a Storybook-only interactive prototype in the portal's account area. It
will demonstrate registry match, name confirmation, cancelled ABN
acknowledgement, ABR outage fallback, optional postal address suggestion, and
editable signed-in contact details with simulated data.

The prototype will not call ABR, add an API endpoint, or change the production
account flow. This keeps the demo safe to review before the backend contract and
service integration are implemented.

## Requirements

- Show ABN status and the registry-reported entity name.
- Require the user to confirm a changed name before continuing.
- Require acknowledgement before continuing with a cancelled ABN.
- Allow manual entity-name entry when lookup is unavailable.
- Offer postal-address data as an optional suggestion without changing the
  street address.
- Prefill contact fields from a sample signed-in profile and allow editing.
- Clearly identify all registry results as simulated prototype data.

## Architecture Changes

- `ClientApp/src/routes/account/AbnLookupPrototype.tsx`: interactive prototype
  component with local scenario data and form state.
- `ClientApp/src/routes/account/AbnLookupPrototype.stories.tsx`: active match,
  name change, cancelled ABN, unavailable service, and end-to-end interaction
  stories.

## Implementation Steps

### Phase 1: Prototype acceptance stories

1. **Write interaction stories** (File:
   `ClientApp/src/routes/account/AbnLookupPrototype.stories.tsx`)
   - Action: Add stories for each approved lookup outcome and user journey,
     asserting visible status, confirmation/acknowledgement requirements,
     optional address suggestion, and editable contact details.
   - Why: Prove the prototype behaviors through the project's Storybook test
     runner.
   - Dependencies: None.
   - Risk: Low.

### Phase 2: Interactive prototype

1. **Implement the prototype** (File:
   `ClientApp/src/routes/account/AbnLookupPrototype.tsx`)
   - Action: Add local state and accessible UI for the scenarios in the stories,
     using documented portal alert and button components.
   - Why: Give the team a concrete reviewable customer-flow prototype before API
     integration.
   - Dependencies: Phase 1.
   - Risk: Low.

## Testing Strategy

- Storybook interaction tests for each scenario, using no network calls.
- Type-check and lint the authored TSX files.
- Run the changed-story suite and review the rendered Storybook stories.

## Success Criteria

- [ ] Stories cover active match, changed name, cancelled ABN, unavailable
      lookup, optional postal address suggestion, and editable contact details.
- [ ] Confirmation and acknowledgement gates behave as specified.
- [ ] Simulated data is clearly labeled and cannot be mistaken for a live ABR
      result.
- [ ] No production route, generated API client, backend contract, or live
      integration is changed.
- [ ] Changed stories and lint/type checks pass.
