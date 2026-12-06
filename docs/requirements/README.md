# Requirements and Gherkin Policy

This document defines the canonical sources and approval rules for product
requirements and executable Gherkin acceptance criteria in this repository. The
policy applies to new behavior and changes to existing behavior.

## Source of truth

Approved product and business requirements are recorded as Markdown files under
`docs/requirements/`, one stable requirement ID per record. The directory index
in this document links each record and shows its status. A GitHub issue, product
brief, design, code comment, current implementation, or test result may inform a
requirement, but is not an approved requirement until the decision is recorded
here and approved as described below.

Gherkin feature files under `tests/e2e/features/` are the executable acceptance
criteria for the user-visible behavior they cover. Each new or materially
changed product-behavior scenario must identify its requirement record using a
`@REQ-...` tag. Gherkin does not replace the requirement record: the record
states the accepted business outcome and constraints; linked scenarios make
observable behavior testable.

Storybook-only features under `tests/e2e/features/storybook/` may describe
component or documentation coverage without a product requirement ID. If one of
those scenarios defines required product behavior, link it to an approved
requirement as well.

When an authoritative external source governs a requirement, such as
legislation, a service owner decision, or an approved API contract, cite the
exact document, revision, and relevant section in the requirement record. The
repository record captures the adopted interpretation and approval; it does not
silently replace the external authority.

## Authority and conflict handling

Use this order when establishing intent:

1. Applicable law, regulation, or formally approved external contract.
2. The current approved requirement record in `docs/requirements/`.
3. The linked, approved Gherkin scenarios as the testable acceptance detail.
4. Issues, proposals, designs, and other supporting material as context only.

The implementation and existing tests are evidence of current behavior, not
authority for intended behavior. If a requirement and its Gherkin disagree, or
the external source is ambiguous, stop the affected behavior change and obtain a
decision from the named requirement owner. Update the requirement and its
scenarios together. Do not choose one source silently or infer approval from a
passing test.

## Requirement records and IDs

Use the template in [`TEMPLATE.md`](./TEMPLATE.md). Assign stable IDs in the
form `REQ-<DOMAIN>-<NNN>`, for example `REQ-ACCOUNT-001`. Do not recycle an ID
after a requirement is superseded. Keep the requirement directory grouped by
domain, for example `docs/requirements/account/REQ-ACCOUNT-001.md`.

Each record must include:

- a concise, outcome-focused requirement statement and rationale;
- status: `Draft`, `Approved`, or `Superseded`;
- the accountable product or domain owner;
- the exact source material and version/section, where applicable;
- observable acceptance criteria and links to their Gherkin scenarios;
- for `Approved` records, the approving authority, approval date, and durable
  approval evidence (normally the approving GitHub PR review).

Keep the index below current. A requirement can be approved only when its owner
and approving authority are identifiable and the evidence is recorded. If the
owner or approver is unknown, leave it `Draft`; implementation dependent on that
decision is blocked.

## Approval and change workflow

1. Record a proposed requirement as `Draft` and identify its source and owner.
2. Review the business meaning, boundaries, dependencies, and failure cases with
   the accountable owner. Resolve ambiguities before implementation.
3. Add or update linked Gherkin scenarios using existing supported steps where
   possible. Keep the scenarios focused on observable behavior.
4. Submit the requirement record and its Gherkin changes together in a pull
   request. The named product/domain owner must approve the requirement; code
   review or CI success alone is not product approval.
5. After approval, set the record to `Approved` and record the approver, date,
   and PR evidence before merge. The approving owner must confirm the final
   requirement and Gherkin diff; if the update invalidates their review, obtain
   approval again. Implement behavior against the approved record and run the
   configured Gherkin checks.
6. When intent changes, update the requirement and its scenarios in the same
   pull request. Mark replaced records `Superseded` and link their replacement;
   do not erase their decision history or reuse their IDs.

An urgent implementation may be prepared while approval is pending, but it must
not be described as meeting an approved requirement or merged as an accepted
behavior change until the required approval is recorded.

## Gherkin traceability rules

- Put one or more requirement tags such as `@REQ-ACCOUNT-001` on each new or
  materially changed requirement-backed feature or scenario. Prefer
  scenario-level tags when a feature contains scenarios for different
  requirements.
- In the requirement record, link to the feature path and scenario name. Keep
  links current when scenarios move or are renamed.
- Use Gherkin for behavior a user or external system can observe. Do not encode
  implementation details as acceptance criteria.
- Reuse registered step definitions. Record a missing behavior or step gap
  instead of inventing unsupported steps.
- Keep Storybook coverage scenarios distinct from product requirements unless
  they express approved user-visible behavior.
- Preserve existing unlinked features as regression coverage. They are legacy
  coverage, not proof of formal requirement approval. Add traceability when a
  feature is materially changed or when its behavior is next governed by an
  approved requirement; do not manufacture requirement IDs for them.

## Current register

No approved requirement records are registered yet. Existing Gherkin features
remain regression coverage until they are linked to approved records. Add a row
for each requirement record as it is approved.

| ID  | Requirement | Status | Gherkin coverage |
| --- | ----------- | ------ | ---------------- |

## References

- [Gherkin feature authoring instructions](../../.github/instructions/playwright-bdd-features.instructions.md)
- [E2E testing layout and commands](../codebase/TESTING.md)
