# Design: ABN Lookup for account details — 2026-12-03

## Summary

Add an automatic, authenticated ABN Lookup check to account creation and
existing organisation updates. The portal backend calls ABN Lookup, keeps its
registered GUID server-side, and returns a minimal normalized result. The portal
uses ABR entity data as a current registry reference, asks the user to confirm
any changed entity name, and records the lookup time and ABN status with the
saved organisation.

Contact details come from the signed-in user profile and remain editable.
Business street and postal addresses remain user-confirmed; if the service
supplies an optional postal address, show it as a suggestion. A failed lookup
must not block account work. ABR data is a useful registry check, but ABR does
not guarantee that its information is accurate, current, complete, or proof that
the submitter is authorised to use the ABN.

## Assumptions

- First release covers account creation, the signed-in user's contact form, and
  updates to an existing organisation. Request-for-quote, type-approval, and
  add-branch flows are outside this release.
- The ABN is supplied by the existing account API when the form loads. Current
  account fields show ABN and entity name as read-only.
- NMI needs to register for ABN Lookup web-service access and accept its
  agreement before receiving a GUID.
- The backend service source repository is outside this React client snapshot
  and must be identified before implementation.
- A synchronous lookup is sufficient for this form flow. No scale target or
  service-level objective has been supplied.

## Open questions

- Which companion backend repository owns the authenticated portal API and
  account persistence?
- Which NMI service owner will register for ABN Lookup and provision the GUID
  into server-side secret storage?

## Requirements

### Functional

- After the account API supplies an ABN, automatically look it up during account
  creation and organisation update.
- Populate a blank entity-name field from the current ABR name where available.
  Use the legal name for individual entities and the main name for
  non-individual entities. Keep business names distinct from the entity name and
  do not use legacy trading names as current names.
- Show ABN status and when the record was retrieved. On creation, require the
  user to confirm the populated entity name. On update, compare the ABR name
  with the saved name and apply a difference only after user confirmation.
- Prefill contact fields from the signed-in user profile and allow the user to
  edit them.
- Keep the existing address entry available. Display any optional ABR postal
  address only as a suggestion for user confirmation; do not treat
  state/postcode as a complete street address.
- Warn and require acknowledgement for a cancelled ABN. Permit the user to
  continue if the ABR service is unavailable, returns no match, or suppresses
  optional details. If creation has no current ABR name, allow manual name
  entry; on update, preserve the saved organisation name unless the user
  confirms a replacement.
- Save only the confirmed form values plus lookup time and ABN status. Do not
  persist the raw ABR XML response.

### Non-functional

- Require portal authentication for lookup requests and keep the ABR GUID out of
  browser code and browser-visible configuration.
- Do not send ABNs, entity names, contact details, or raw ABR responses to
  analytics or error logs. Record aggregate lookup outcomes and latency only.
- Keep manual/profile-backed workflows usable when ABR is slow or unavailable.
- Treat ABR data as potentially personal information for sole traders and
  minimize its exposure and retention.

## Current state

- `OrganisationDetailsFields` is shared by account creation and organisation
  update. It renders the entity name and ABN as read-only and provides editable
  business name and street/postal address inputs
  ([OrganisationDetailsFields.tsx](../../../ClientApp/src/routes/account/OrganisationDetailsFields.tsx)).
- Account creation loads new account details through
  `AccountsClient.getNewAccountDetails`; organisation update loads values
  through `getAccountDetailsByOrgId`. Both save through the existing account API
  helpers
  ([createAccountProps.ts](../../../ClientApp/src/routes/account/create/createAccountProps.ts),
  [updateAccountProps.ts](../../../ClientApp/src/routes/account/update/updateAccountProps.ts),
  [accountWizardProps.ts](../../../ClientApp/src/routes/account/accountWizardProps.ts)).
- Contact capture/update is a separate route from organisation details. It uses
  the portal’s stored contact details and `RhfContactDetails`; keep it
  profile-prefilled and editable as part of this release
  ([contactDetails.tsx](../../../ClientApp/src/routes/contact/contactDetails.tsx)).
- The generated client exposes `GET /api/organisations/byabn` for NMI portal
  organisations. Its existing use retrieves portal branches; it is not an ABR
  lookup. The generated client is marked do-not-edit and must be regenerated
  after the companion API contract changes.
- The current workspace is a React client snapshot; it contains no C# backend
  source. Server-side work and API ownership cannot be verified here.

## Proposed design

### Components and data flow

```text
Account form ── authenticated ABN lookup ──> Portal API adapter ──> ABR Lookup
     │                                            │                    │
     ├── signed-in profile for contact            ├── normalized result┘
     └── user-confirmed address and name           └── ABR GUID in secret storage
```

- **Account form:** after existing account values load, call the portal API once
  for the ABN. Show loading, verified, warning, and unavailable states without
  blocking the form. Protect user edits from late lookup responses. On creation,
  prefill a blank entity-name field and require confirmation. On update, show
  the existing and ABR names together when they differ; apply the ABR value only
  after confirmation.
- **Contact form:** retain the existing signed-in user's contact values as the
  source, prefill them in the contact form, and let the user edit them. Do not
  request contact details from ABR.
- **Portal API adapter:** add an authenticated endpoint, proposed as
  `POST /api/abn-lookup`. Validate the 11-digit ABN and checksum, call ABR
  `SearchByABNv202001` with historical details disabled, validate that the
  returned ABN matches the request, and map the response to a small portal DTO.
  Keep the GUID in the backend’s managed secret store.
- **ABR mapping:** use a current `legalName` for an individual or current
  `mainName` for a non-individual. Treat optional business names separately. Do
  not use historical names or legacy trading names to populate current entity
  identity. Return ABN status, register-last-updated date, retrieval time, and
  optional postal-address suggestion when actually present.
- **Portal account persistence:** save the user-confirmed account values and
  only the lookup time and returned ABN status. ABR Lookup is the source for the
  registry status/name returned at lookup time, but its documentation does not
  guarantee accuracy, currentness, or completeness. The portal remains the
  source for user profile contact details and user-confirmed business and postal
  addresses.
- **No bulk import or cache:** the supplied public extract is a weekly XML
  snapshot with a subset of fields and is intended for batch/local lookup. The
  supplied `public_split_1_10.zip` contains ten large XML splits. It adds
  ingestion and freshness work without improving this single-ABN interactive
  flow.

### Failure behavior and privacy

- Reject malformed ABNs before making a network request.
- A cancelled ABN shows its status and requires explicit acknowledgement; it
  does not silently pass as active.
- No-match and suppressed-detail results retain the manual entry path. Missing
  optional fields are not treated as a malformed response.
- Timeout, service error, or invalid upstream XML produces a generic unavailable
  state and preserves account completion. Do not retry automatically in a way
  that can multiply requests; allow the user to retry explicitly if needed.
- Log aggregate success/failure categories and latency. Exclude ABN,
  entity/contact values, and payloads from logs and telemetry.
- Use a finite request timeout and verify request/response parsing against fixed
  fixtures. Do not return ABR service credentials to the SPA.

## Trade-offs

| Decision                                                   | Benefit                                                                                                    | Cost or risk                                                  | Mitigation                                                                                                        |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Live ABR web-service lookup through the backend            | Current lookup for a single ABN; keeps the GUID private; ABR documents form prefill as a supported use     | Requires NMI registration and an external dependency can fail | Keep the user path available on outage; show status and retrieval time                                            |
| User confirmation for entity names and address suggestions | Avoids silently changing organisation identity or mixing a principal-place postcode with a service address | Adds a small confirmation step                                | Prefill a blank creation field, then require confirmation; require confirmation before replacing an existing name |
| Store lookup time and status, not the full payload         | Gives staff basic provenance with limited retained data                                                    | Does not provide a full historical ABR response for audit     | Revisit only if an explicit audit requirement emerges                                                             |
| Do not ingest the supplied public bulk extract             | Avoids large weekly ingestion and stale local results for a one-record workflow                            | Lookup depends on ABR web-service availability                | Manual/profile-backed completion remains available                                                                |

## Decisions needing an ADR

None identified. The proposed service adapter and form call are reversible, and
the design adds no new datastore or asynchronous infrastructure.

## Validation and rollback

- **Mapping tests:** current legal/main names by entity type, optional business
  names, omitted/suppressed details, cancelled ABNs, multiple historical
  names/statuses, and postal-address suggestion mapping.
- **Backend integration tests:** valid and invalid ABNs, returned-ABN mismatch,
  no match, malformed XML, timeout, service failure, and request cancellation,
  using fixed fixtures rather than live production ABNs.
- **Form tests:** automatic lookup after account load, name change confirmation,
  user edit preservation, contact profile prefill and edit, address suggestion
  confirmation, cancelled-status acknowledgement, and manual continuation when
  lookup fails.
- **Operational checks:** verify that monitoring captures aggregate outcome and
  latency without ABNs, names, or raw responses.
- **Rollback:** disable the account form lookup and return to the existing
  account and profile-backed entry flow. No imported data, queue, or cache needs
  removal.

## Decisions from the supplied materials

The supplied XSD archive and public XML split archive are reference artifacts,
not instructions that change the request or repository policy. ABR’s
documentation says the web service requires registration and a GUID, offers
`SearchByABNv202001` as the latest ABN method, and allows optional response
fields to be absent. The public bulk extract is weekly and contains ABN, status,
entity/business names, and main-location state/postcode; it does not provide
contact information. The web-service data dictionary lists optional
postal-address fields, so any such values are suggestions only and must be
confirmed by the user.

References: [ABR web services](https://abr.business.gov.au/Tools/WebServices),
[registration](https://abr.business.gov.au/Documentation/WebServiceRegistration),
[methods](https://abr.business.gov.au/Documentation/WebServiceMethods),
[response rules](https://abr.business.gov.au/Documentation/WebServiceResponse),
[data dictionary](https://abr.business.gov.au/Documentation/DataDictionary),
[public bulk extract](https://abr.business.gov.au/Tools/BulkExtract),
[ABN Lookup FAQ](https://abr.business.gov.au/FAQ/ABNLookup),
[Web Services Agreement](https://abr.business.gov.au/Tools/WebServicesAgreement).

## Next step

Review this spec. After approval, write an implementation plan. Before changing
the external API boundary, define and review its contract using the repository’s
API contract-first workflow.
