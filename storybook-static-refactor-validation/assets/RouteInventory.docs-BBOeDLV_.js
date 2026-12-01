'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { b as n, m as r } from './blocks-L7k6zN4Q.js';
import { i, r as a } from './react-B9xLkbvg.js';
import { n as o, t as s } from './DocsTable-DMKR4LzW.js';
function c(e) {
  let t = {
    code: `code`,
    h1: `h1`,
    h2: `h2`,
    li: `li`,
    p: `p`,
    strong: `strong`,
    ul: `ul`,
    ...i(),
    ...e.components,
  };
  return (0, u.jsxs)(u.Fragment, {
    children: [
      (0, u.jsx)(r, { title: `Migration/Routes` }),
      `
`,
      (0, u.jsx)(t.h1, { id: `routes`, children: `Routes` }),
      `
`,
      (0, u.jsx)(t.p, {
        children: (0, u.jsxs)(t.strong, {
          children: [
            `Canonical route inventory, wrappers, and migration impact from the Framework
route configuration in `,
            (0, u.jsx)(t.code, { children: `ClientApp/src/routes.ts` }),
            `.`,
          ],
        }),
      }),
      `
`,
      (0, u.jsx)(t.h2, { id: `route-matrix`, children: `Route Matrix` }),
      `
`,
      (0, u.jsx)(s, {
        headers: [`Path`, `Wrapper`, `Header/Footer`],
        rows: [
          ['`/`', '`Layout`', `Yes`],
          ['`/dashboard`', '`AuthenticatedElement`', `Yes`],
          ['`/dashboard-ta`', '`AuthenticatedElement`', `Yes`],
          ['`/create-account/*`', '`AuthenticatedElement`', `No`],
          ['`/update-organisation/:id/*`', '`AuthenticatedElement`', `No`],
          ['`/create-contact/*`', '`AuthenticatedElement`', `No`],
          ['`/update-contact/*`', '`AuthenticatedElement`', `No`],
          ['`/success-creating-account`', '`AuthenticatedElement`', `No`],
          ['`/add-branch/*`', '`AuthenticatedElement`', `No`],
          ['`/request-for-quote-create`', '`AuthenticatedElement`', `Yes`],
          ['`/ta/type-approval-create-pre`', '`AuthenticatedElement`', `Yes`],
          ['`/ta/:id/*`', '`AuthenticatedElement`', `No`],
          ['`/ta/type-approval-create`', '`AuthenticatedElement`', `Yes`],
          ['`/ta/type-approval-success/:id/*`', '`AuthenticatedElement`', `No`],
          ['`/ta/:id/manage`', '`AuthenticatedElement`', `Yes`],
          ['`/request-for-quote-copy/:id/*`', '`AuthenticatedElement`', `Yes`],
          [
            '`/request-for-quote/:id/view-summary/*`',
            '`AuthenticatedElement`',
            `No`,
          ],
          ['`/request-for-quote/:id/*`', '`AuthenticatedElement`', `No`],
          [
            '`/request-for-quote-success/:id/*`',
            '`AuthenticatedElement`',
            `No`,
          ],
          ['`/submitted-success/:id/*`', '`AuthenticatedElement`', `No`],
          ['`/accept-quote-create/:id/*`', '`AuthenticatedElement`', `Yes`],
          ['`/accept-quote/:id/*`', '`AuthenticatedElement`', `No`],
          ['`/quotation/:id/*`', '`AuthenticatedElement`', `Yes`],
          ['`/instrument-reports/:id/*`', '`AuthenticatedElement`', `Yes`],
          ['`/report/:id/*`', '`AuthenticatedElement`', `Yes`],
          ['`/services-we-offer`', '`AuthenticatedElement`', `Yes`],
          ['`/sign-in`', '`AuthenticatedElement`', `Yes`],
          ['`/sign-out`', `direct route`, `No`],
          ['`/sign-out-helper`', '`Layout`', `Yes`],
          ['`/help-guide`', '`Layout`', `Yes`],
          ['`/help-guide/how-to-setup-access`', '`Layout`', `Yes`],
          ['`/help-guide/faqs`', '`Layout`', `Yes`],
          ['`/server-error`', '`PreConditions`', `Yes`],
          ['`/conflict`', '`AuthenticatedElement`', `Yes`],
          ['`/forbidden`', '`AuthenticatedElement`', `Yes`],
          ['`/no-longer-available`', '`AuthenticatedElement`', `Yes`],
          ['`/unprocessable`', '`AuthenticatedElement`', `Yes`],
          ['`/precondition-failed`', '`AuthenticatedElement`', `Yes`],
          ['`/service-unavailable`', '`AuthenticatedElement`', `Yes`],
          ['`/not-found`', '`PreConditions`', `Yes`],
          ['`*`', '`PreConditions`', `Yes`],
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, { id: `route-families`, children: `Route Families` }),
      `
`,
      (0, u.jsx)(s, {
        headers: [`Folder`, `Notes`],
        rows: [
          [
            '`acceptQuote`',
            `Multi-step authenticated wizard with save and submit flows`,
          ],
          [
            '`account`',
            `Account creation, update, branch creation, and confirmation`,
          ],
          [
            '`common`',
            `Shared route literals, status helpers, and error mapping`,
          ],
          ['`contact`', `Contact create and update flows`],
          [
            '`dashboard`',
            `Authenticated landing route with list and paging behaviour`,
          ],
          ['`help-guide`', `Public help hub and support content`],
          ['`measurementReport`', `Report listing and detail views`],
          ['`preConditions`', `Terms-of-use, auth, and completion gating`],
          ['`quotation`', `Quote detail and related contact information`],
          [
            '`requestForQuote`',
            `Request-for-quote wizard, copy flow, summary, success`,
          ],
          ['`services-we-offer`', `Authenticated service catalogue`],
          ['`sign-in`', `Redirect entry point`],
          ['`sign-out`', `Explicit sign-out flow`],
          ['`sign-out-helper`', `Public completion page after sign-out`],
          [
            '`ta`',
            `Pattern/type approval pre-application, wizard, success, dashboard, and management surfaces`,
          ],
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, { id: `migration-notes`, children: `Migration Notes` }),
      `
`,
      (0, u.jsxs)(t.ul, {
        children: [
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              `Routes with `,
              (0, u.jsx)(t.code, {
                children: `displayHeaderAndFooter={false}`,
              }),
              ` are multi-step form surfaces and
should migrate with wizard-shell parity first.`,
            ],
          }),
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              (0, u.jsx)(t.code, { children: `AuthenticatedElement` }),
              ` is the dominant route wrapper and remains a migration
dependency even when route components are moved incrementally.`,
            ],
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `Error routes are not decorative pages; they encode real HTTP status behaviour
and must stay visible in Storybook during migration.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `generated-coverage-inventory`,
        children: `Generated coverage inventory`,
      }),
      `
`,
      (0, u.jsxs)(t.p, {
        children: [
          ` | Source/export | Classification |
Owner | Required states | Story IDs | | --- | --- | --- | ---: | --- | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/create/index.tsx#default`,
          }),
          ` | direct | default |
2 | routes-acceptquote-create--looks-up-quote-then-report-recipient,
routes-acceptquote-create--quote-lookup-failure-creates-nothing | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/deliveryAndReturn.tsx#default`,
          }),
          ` | direct |
AcceptQuote | 1 | routes-acceptquote--quotation-summary-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/deliveryAndReturnFormFields.tsx#DeliveryAndReturnFormValues`,
          }),
          `
| nonvisual | DeliveryAndReturnFormValues | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/deliveryAndReturnFormFields.tsx#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/deliveryAndReturnOptions.ts#RETURN_CONTACT_TYPE_OPTIONS`,
          }),
          `
| nonvisual | RETURN_CONTACT_TYPE_OPTIONS | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/deliveryAndReturnOptions.ts#RETURN_METHOD_OPTIONS`,
          }),
          `
| nonvisual | RETURN_METHOD_OPTIONS | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/deliveryAndReturnProps.ts#default`,
          }),
          ` | nonvisual
| default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/deliveryAndReturnProps.ts#deliveryAndReturnHidingFields`,
          }),
          `
| nonvisual | deliveryAndReturnHidingFields | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/index.tsx#default`,
          }),
          ` | direct | default | 4 |
routes-acceptquote-shell--loads-statuses-then-first-step,
routes-acceptquote-shell--no-step-statuses-is-not-found,
routes-acceptquote-shell--quote-lookup-failure-is-not-found,
routes-acceptquote-shell--unknown-application-is-not-found | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/paymentDetails.tsx#default`,
          }),
          ` | direct |
AcceptQuote | 1 | routes-acceptquote--quotation-summary-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/paymentDetailsFormFields.tsx#PaymentDetailsFormValues`,
          }),
          `
| nonvisual | PaymentDetailsFormValues | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/paymentDetailsFormFields.tsx#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/paymentDetailsProps.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/quotationSummary.tsx#default`,
          }),
          ` | direct |
AcceptQuote | 1 | routes-acceptquote--quotation-summary-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/reportRecipient.tsx#default`,
          }),
          ` | direct |
AcceptQuote | 1 | routes-acceptquote--quotation-summary-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/reportRecipientFormFields.tsx#ReportRecipientFormValues`,
          }),
          `
| nonvisual | ReportRecipientFormValues | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/reportRecipientFormFields.tsx#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/reportRecipientProps.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/submittedSuccess.tsx#default`,
          }),
          ` | direct |
default | 1 | routes-exportcoverage--accept-quote-submitted | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/summaryAndAccept.tsx#default`,
          }),
          ` | direct |
AcceptQuote | 1 | routes-acceptquote--quotation-summary-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/summaryAndAcceptFormFields.tsx#AcceptanceField`,
          }),
          `
| nonvisual | AcceptanceField | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/summaryAndAcceptFormFields.tsx#AssociatedDisputeFields`,
          }),
          `
| nonvisual | AssociatedDisputeFields | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/summaryAndAcceptFormFields.tsx#SummaryAndAcceptFormValues`,
          }),
          `
| nonvisual | SummaryAndAcceptFormValues | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/summaryAndAcceptProps.ts#default`,
          }),
          ` | nonvisual
| default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/summaryAndAcceptProps.ts#summaryAndAcceptOwnHidingFields`,
          }),
          `
| nonvisual | summaryAndAcceptOwnHidingFields | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/types.ts#AcceptQuoteStepProps`,
          }),
          ` | nonvisual |
AcceptQuoteStepProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/types.ts#DeliveryAndReturnProps`,
          }),
          ` | nonvisual |
DeliveryAndReturnProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/types.ts#PaymentDetailsProps`,
          }),
          ` | nonvisual |
PaymentDetailsProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/types.ts#QuotationSummaryProps`,
          }),
          ` | nonvisual |
QuotationSummaryProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/types.ts#ReportRecipientProps`,
          }),
          ` | nonvisual |
ReportRecipientProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/types.ts#SummaryAndAcceptProps`,
          }),
          ` | nonvisual |
SummaryAndAcceptProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/validation.ts#deliveryAndReturnSaveValidation`,
          }),
          `
| nonvisual | deliveryAndReturnSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/validation.ts#deliveryAndReturnSubmitValidation`,
          }),
          `
| nonvisual | deliveryAndReturnSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/validation.ts#paymentDetailsSaveValidation`,
          }),
          ` |
nonvisual | paymentDetailsSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/validation.ts#paymentDetailsSubmitValidation`,
          }),
          `
| nonvisual | paymentDetailsSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/validation.ts#reportRecipientSaveValidation`,
          }),
          ` |
nonvisual | reportRecipientSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/validation.ts#reportRecipientSubmitValidation`,
          }),
          `
| nonvisual | reportRecipientSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/validation.ts#summaryAndAcceptSaveValidation`,
          }),
          `
| nonvisual | summaryAndAcceptSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/acceptQuote/validation.ts#summaryAndAcceptSubmitValidation`,
          }),
          `
| nonvisual | summaryAndAcceptSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/accountDetails.tsx#default`,
          }),
          ` | direct |
CreateAccountStep | 1 | routes-account-createaccountstep--organisation-details |
| `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/addBranch/addBranchProps.ts#default`,
          }),
          ` | nonvisual
| default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/addBranch/index.tsx#default`,
          }),
          ` | direct | default |
2 | routes-account-addbranch--loads-branch-form,
routes-account-addbranch--confirmation-cancel-then-confirm-adds | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/addBranch/validation.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/create/createAccountProps.ts#default`,
          }),
          ` | nonvisual
| default | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/create/index.tsx#default`,
          }),
          `
| direct | default | 2 |
routes-account-create--invalid-submit-blocks-confirmation,
routes-account-create--confirm-creates-account | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/created/index.tsx#default`,
          }),
          ` | direct | default | 1
| routes-exportcoverage--account-created | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/organisationDetails.tsx#default`,
          }),
          ` | direct |
OrganisationDetails | 1 | routes-account-organisationdetails--default | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/update/index.tsx#default`,
          }),
          ` | direct | default | 4 |
routes-account-update--loads-organisation-for-editing,
routes-account-update--confirmation-cancel-then-confirm-saves,
routes-account-update--malformed-id-is-not-found,
routes-account-update--non-positive-id-is-not-found | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/update/updateAccountProps.ts#default`,
          }),
          ` | nonvisual
| default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/update/validation.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/account/validation.ts#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/NMIContactDetails.tsx#default`,
          }),
          ` | direct | default |
1 | routes-exportcoverage--measurement-report-contact | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/commonMessages.ts#errorMessages`,
          }),
          ` | nonvisual |
errorMessages | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/constants.ts#default`,
          }),
          `
| nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/constants.ts#defaultFilter`,
          }),
          ` | nonvisual |
defaultFilter | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/constants.ts#discardChanges`,
          }),
          ` | nonvisual |
discardChanges | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/dashboardNotifications.ts#DashBoardNotifications`,
          }),
          ` |
nonvisual | DashBoardNotifications | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/enums.ts#DashboardItemStatus`,
          }),
          ` | nonvisual |
DashboardItemStatus | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/enums.ts#Environment`,
          }),
          ` | nonvisual | Environment | 0
| none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/enums.ts#PaDashboardItemStatus`,
          }),
          ` |
nonvisual | PaDashboardItemStatus | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/enums.ts#QuoteStatus`,
          }),
          ` | nonvisual | QuoteStatus | 0
| none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/enums.ts#ReportStatus`,
          }),
          ` | nonvisual |
ReportStatus | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/errorRoutes.ts#default`,
          }),
          `
| nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#contentLoaded`,
          }),
          ` | nonvisual |
contentLoaded | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#downloadFileFromUrl`,
          }),
          ` | nonvisual
| downloadFileFromUrl | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#formatBannerTitle`,
          }),
          ` | nonvisual |
formatBannerTitle | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#formatOrganisationTitle`,
          }),
          ` |
nonvisual | formatOrganisationTitle | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#formatTradingBranch`,
          }),
          ` | nonvisual
| formatTradingBranch | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#formatTradingBranchFromStrings`,
          }),
          `
| nonvisual | formatTradingBranchFromStrings | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getEnvironment`,
          }),
          ` | nonvisual |
getEnvironment | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getFileDetails`,
          }),
          ` | nonvisual |
getFileDetails | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getFileIdFromBase64`,
          }),
          ` | nonvisual
| getFileIdFromBase64 | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getFileSize`,
          }),
          ` | nonvisual |
getFileSize | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getFileUrlFromBase64`,
          }),
          ` |
nonvisual | getFileUrlFromBase64 | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getFormattedAddress`,
          }),
          ` | nonvisual
| getFormattedAddress | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getMakeModelDetails`,
          }),
          ` | nonvisual
| getMakeModelDetails | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getQuotationFileDetails`,
          }),
          ` |
nonvisual | getQuotationFileDetails | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#getQuoteOfferPageNumber`,
          }),
          ` |
nonvisual | getQuoteOfferPageNumber | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#handleAlertScroll`,
          }),
          ` | nonvisual |
handleAlertScroll | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#handleReportFileError`,
          }),
          ` |
nonvisual | handleReportFileError | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#handleUnexpectedError`,
          }),
          ` |
nonvisual | handleUnexpectedError | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#isEmptyGuid`,
          }),
          ` | nonvisual |
isEmptyGuid | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#isValidGUID`,
          }),
          ` | nonvisual |
isValidGUID | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#mapToUserProfile`,
          }),
          ` | nonvisual |
mapToUserProfile | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#openInNewTab`,
          }),
          ` | nonvisual |
openInNewTab | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#openPdfPageInNewTab`,
          }),
          ` | nonvisual
| openPdfPageInNewTab | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#sanitiseHtml`,
          }),
          ` | nonvisual |
sanitiseHtml | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#selectDashboardTab`,
          }),
          ` | nonvisual
| selectDashboardTab | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#sortList`,
          }),
          ` | nonvisual | sortList
| 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/helperFunctions.ts#triggerDownload`,
          }),
          `
| nonvisual | triggerDownload | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/openWindow.ts#NEW_TAB_TARGET`,
          }),
          ` | nonvisual |
NEW_TAB_TARGET | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/openWindow.ts#NO_OPENER_FEATURES`,
          }),
          ` | nonvisual |
NO_OPENER_FEATURES | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/openWindow.ts#openInternalRouteInNewTab`,
          }),
          ` |
nonvisual | openInternalRouteInNewTab | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/openWindow.ts#openPdfPageInSecureNewTab`,
          }),
          ` |
nonvisual | openPdfPageInSecureNewTab | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/openWindow.ts#openUrlInSecureNewTab`,
          }),
          ` | nonvisual |
openUrlInSecureNewTab | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/quoteStatus.ts#proceedDeclineValidStatuses`,
          }),
          ` |
nonvisual | proceedDeclineValidStatuses | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/quoteStatus.ts#validPillStatuses`,
          }),
          ` | nonvisual |
validPillStatuses | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/quoteStatus.ts#validQuoteIdStatus`,
          }),
          ` | nonvisual |
validQuoteIdStatus | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/quoteStatus.ts#viewArtefactHeadingStatus`,
          }),
          ` |
nonvisual | viewArtefactHeadingStatus | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/quoteStatus.ts#viewQuotationAcceptMenu`,
          }),
          ` | nonvisual
| viewQuotationAcceptMenu | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/routeParams.ts#APPLICATION_ID_PATTERN`,
          }),
          ` | nonvisual
| APPLICATION_ID_PATTERN | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/routeParams.ts#POSITIVE_INTEGER_PATTERN`,
          }),
          ` |
nonvisual | POSITIVE_INTEGER_PATTERN | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/routeParams.ts#getValidApplicationId`,
          }),
          ` | nonvisual |
getValidApplicationId | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/common/routeParams.ts#getValidPositiveIntegerId`,
          }),
          ` |
nonvisual | getValidPositiveIntegerId | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/contact/contactDetails.tsx#default`,
          }),
          ` | direct | default | 1
| routes-exportcoverage--contact-details | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/contact/contactWizardStepProps.ts#completeContactDetails`,
          }),
          `
| nonvisual | completeContactDetails | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/contact/contactWizardStepProps.ts#loadContactDetails`,
          }),
          ` |
nonvisual | loadContactDetails | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/contact/create/createContactProps.ts#default`,
          }),
          ` | nonvisual
| default | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/contact/create/index.tsx#default`,
          }),
          `
| direct | default | 2 |
routes-contact-create--invalid-submit-blocks-confirmation,
routes-contact-create--confirm-creates-contact | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/contact/update/index.tsx#default`,
          }),
          ` | direct | default | 3 |
routes-contact-update--loads-existing-contact,
routes-contact-update--confirmation-cancel-then-confirm-saves,
routes-contact-update--save-failure-still-completes | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/contact/update/updateContactProps.ts#default`,
          }),
          ` | nonvisual
| default | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/contact/validation.ts#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/dashboard/dashboard-ta.tsx#default`,
          }),
          ` | direct |
DashboardTypeApproval | 1 | routes-dashboard-dashboardtypeapproval--shell | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/dashboard/index.tsx#default`,
          }),
          ` | direct | Dashboard | 1 |
routes-dashboard--empty-state | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/help-guide/faqs.tsx#default`,
          }),
          ` | direct | default | 1 |
routes-exportcoverage--help-faqs | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/help-guide/how-to-setup-access.tsx#default`,
          }),
          ` | direct |
default | 1 | routes-exportcoverage--help-setup-access | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/help-guide/index.tsx#default`,
          }),
          ` | direct | default | 1 |
routes-exportcoverage--help-guide-route | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/measurementReport/index.tsx#default`,
          }),
          ` | direct | default |
4 | routes-measurementreport-shell--loads-report-for-reference,
routes-measurementreport-shell--lookup-failure-is-not-found,
routes-measurementreport-shell--back-to-dashboard-link,
routes-measurementreport-shell--missing-target-organisation-does-not-load | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/measurementReport/indexList.tsx#default`,
          }),
          ` | direct |
InstrumentReports | 1 | routes-measurementreport-instrumentreports--shell | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/measurementReport/reportDetails.tsx#default`,
          }),
          ` | direct |
default | 1 | routes-exportcoverage--measurement-report-details | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/measurementReport/reportList.tsx#default`,
          }),
          ` | direct |
ReportList | 1 | routes-measurementreport-reportlist--populated | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/preConditions/PreConditions.tsx#PreConditionsProps`,
          }),
          ` |
nonvisual | PreConditionsProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/preConditions/PreConditions.tsx#default`,
          }),
          ` | direct |
PreConditions | 1 | routes-preconditions--renders-protected-content | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/quotation/index.tsx#default`,
          }),
          ` | direct | default | 4 |
routes-quotation-shell--loads-quotation-for-reference,
routes-quotation-shell--lookup-failure-is-not-found,
routes-quotation-shell--newly-accepted-quote-shows-accepted,
routes-quotation-shell--other-quote-keeps-available-status | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/quotation/quoteDetails.tsx#default`,
          }),
          ` | consumer | default |
1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/quotation/types.ts#QuotationtProps`,
          }),
          ` | nonvisual |
QuotationtProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/copy/index.tsx#default`,
          }),
          ` | direct | default
| 2 | routes-requestforquote-copy--copies-source-then-organisation-and-contact,
routes-requestforquote-copy--copy-rejection-keeps-loading | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/create/index.tsx#default`,
          }),
          ` | direct |
default | 2 |
routes-requestforquote-create--pending-then-organisation-and-contact,
routes-requestforquote-create--create-failure-keeps-loading | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/created/index.tsx#default`,
          }),
          ` | direct |
default | 1 | routes-exportcoverage--request-for-quote-created | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/index.tsx#default`,
          }),
          ` | direct | default | 4
| routes-requestforquote-shell--loads-statuses-then-first-step,
routes-requestforquote-shell--invalid-application-id-is-not-found,
routes-requestforquote-shell--status-load-failure-is-not-found,
routes-requestforquote-shell--unknown-application-is-not-found | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/instrumentAndRequest.tsx#default`,
          }),
          ` | direct
| RequestForQuote | 1 | routes-requestforquote--instrument-and-request-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/instrumentAndRequest.tsx#useInstrumentAndRequestLookups`,
          }),
          `
| nonvisual | useInstrumentAndRequestLookups | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/instrumentAndRequestProps.ts#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/instrumentAndRequestProps.ts#isSerialNumberHidden`,
          }),
          `
| nonvisual | isSerialNumberHidden | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/organisationAndContact.tsx#default`,
          }),
          ` |
direct | RequestForQuote | 1 |
routes-requestforquote--instrument-and-request-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/organisationAndContactProps.ts#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/requestForQuoteSummary.tsx#default`,
          }),
          ` |
direct | RequestForQuoteSummary | 1 |
routes-requestforquote-requestforquotesummary--editable | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/requestForQuoteSummaryProps.ts#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/summary/RfqInstrumentSummary.tsx#default`,
          }),
          `
| consumer | default | 1 |
routes-requestforquote-requestforquotesummary--editable | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/summary/RfqOrganisationSummary.tsx#default`,
          }),
          `
| consumer | default | 1 |
routes-requestforquote-requestforquotesummary--editable | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/summary/types.ts#RfqCurrentContact`,
          }),
          ` |
nonvisual | RfqCurrentContact | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/summary/types.ts#RfqSummarySectionProps`,
          }),
          ` |
nonvisual | RfqSummarySectionProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/summary/types.ts#RfqSummaryValues`,
          }),
          ` |
nonvisual | RfqSummaryValues | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/summary/types.ts#isSummaryFieldHidden`,
          }),
          ` |
nonvisual | isSummaryFieldHidden | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/summary/useRfqInstrumentLookups.ts#RfqInstrumentLookups`,
          }),
          `
| nonvisual | RfqInstrumentLookups | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/summary/useRfqInstrumentLookups.ts#useRfqInstrumentLookups`,
          }),
          `
| nonvisual | useRfqInstrumentLookups | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/types.ts#InstrumentAndRequestProps`,
          }),
          ` |
nonvisual | InstrumentAndRequestProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/types.ts#OrganisationAndContactProps`,
          }),
          ` |
nonvisual | OrganisationAndContactProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/types.ts#RequestForQuoteStepProps`,
          }),
          ` |
nonvisual | RequestForQuoteStepProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/types.ts#SummaryProps`,
          }),
          ` | nonvisual |
SummaryProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/validation.ts#instrumentAndRequestSaveValidation`,
          }),
          `
| nonvisual | instrumentAndRequestSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/validation.ts#instrumentAndRequestSubmitValidation`,
          }),
          `
| nonvisual | instrumentAndRequestSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/validation.ts#organisationAndContactSaveValidation`,
          }),
          `
| nonvisual | organisationAndContactSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/validation.ts#organisationAndContactSubmitValidation`,
          }),
          `
| nonvisual | organisationAndContactSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/viewRequestForQuoteSummary.tsx#default`,
          }),
          ` |
direct | ViewRequestForQuoteSummary | 1 |
routes-requestforquote-viewrequestforquotesummary--loading | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/requestForQuote/viewRequestForQuoteSummaryProps.ts#default`,
          }),
          `
| nonvisual | default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/services-we-offer/index.tsx#default`,
          }),
          ` | direct |
ServicesWeOffer | 1 | routes-servicesweoffer--default | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/sign-in/index.tsx#default`,
          }),
          ` | direct | default | 1 |
routes-exportcoverage--sign-in-route | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/sign-out-helper/index.tsx#default`,
          }),
          ` | direct | default | 1
| routes-exportcoverage--sign-out-helper-route | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/sign-out/index.tsx#default`,
          }),
          ` | direct | default | 1 |
routes-exportcoverage--sign-out-route | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/applicationAndInstrument.tsx#default`,
          }),
          ` | direct |
ApplicationAndInstrument | 1 |
routes-typeapproval-applicationandinstrument--edit-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/applicationAndInstrumentProps.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/applicationOptions.ts#applicationTypes`,
          }),
          ` | nonvisual |
applicationTypes | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/applicationOptions.ts#newCertificateSubOptions`,
          }),
          ` |
nonvisual | newCertificateSubOptions | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/applicationOptions.ts#otherApprovalSubOptions`,
          }),
          ` |
nonvisual | otherApprovalSubOptions | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/applicationOptions.ts#variationSubOptions`,
          }),
          ` | nonvisual
| variationSubOptions | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/create/index.tsx#default`,
          }),
          ` | direct | default | 2 |
routes-typeapproval-create--pending-then-organisation-details,
routes-typeapproval-create--create-failure-keeps-loading | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/created/index.tsx#default`,
          }),
          ` | direct | default | 3 |
routes-typeapproval-created--submitted-reference,
routes-typeapproval-created--dashboard-button,
routes-typeapproval-created--dashboard-link | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/displayRules.ts#DisplayRules`,
          }),
          ` | nonvisual |
DisplayRules | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/displayRules.ts#default`,
          }),
          ` |
nonvisual | default | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/index.tsx#default`,
          }),
          ` |
direct | default | 3 |
routes-typeapproval-shell--loads-statuses-then-first-step,
routes-typeapproval-shell--status-load-failure-is-not-found,
routes-typeapproval-shell--unknown-application-is-not-found | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/instrumentInfoPanel.tsx#InstrumentCategory`,
          }),
          ` | nonvisual
| InstrumentCategory | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/instrumentInfoPanel.tsx#InstrumentType`,
          }),
          ` | nonvisual |
InstrumentType | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/instrumentInfoPanel.tsx#default`,
          }),
          ` | direct |
InstrumentInfoPanel | 1 |
routes-typeapproval-instrumentinfopanel--with-references | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/manage/appDetails.tsx#default`,
          }),
          ` | direct |
ApplicationDetails | 1 |
routes-typeapproval-manage-applicationdetails--details-tab | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/manage/appDetailsProps.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/manage/appDocuments.tsx#default`,
          }),
          `
| direct | ApplicationDocuments | 1 |
routes-typeapproval-manage-applicationdocuments--documents-tab | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/manage/appMessages.tsx#default`,
          }),
          ` | direct |
ApplicationMessages | 1 |
routes-typeapproval-manage-applicationmessages--messages-tab | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/manage/index.tsx#default`,
          }),
          ` | direct | default | 1 |
routes-exportcoverage--type-approval-manage | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/organisationAndContact.tsx#default`,
          }),
          ` | direct |
OrganisationAndContact | 1 |
routes-typeapproval-organisationandcontact--edit-step | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/organisationAndContactProps.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/pollUploadProgress.ts#PROGRESS_RETRY_DELAY_MS`,
          }),
          ` |
nonvisual | PROGRESS_RETRY_DELAY_MS | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/pollUploadProgress.ts#PollUploadProgressOptions`,
          }),
          ` |
nonvisual | PollUploadProgressOptions | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/pollUploadProgress.ts#pollUploadProgress`,
          }),
          ` | nonvisual |
pollUploadProgress | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/preApplication.tsx#default`,
          }),
          ` | direct | default | 1 |
routes-typeapproval-preapplication--default | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/rhfSupportingDocuments.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-typeapproval-manage-applicationdetails--details-tab | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/summary/ApplicationSummary.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-typeapproval-manage-applicationdetails--details-tab | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/summary/ContactSummary.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-requestforquote-requestforquotesummary--editable | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/summary/OrganisationSummary.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-typeapproval-manage-applicationdetails--details-tab | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/summary/types.ts#TaSummarySectionProps`,
          }),
          ` | nonvisual |
TaSummarySectionProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/summary/types.ts#TaSummaryValues`,
          }),
          ` | nonvisual |
TaSummaryValues | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/summary/types.ts#isSummaryFieldHidden`,
          }),
          ` | nonvisual |
isSummaryFieldHidden | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/summaryAndSubmit.tsx#default`,
          }),
          ` | direct |
SummaryAndSubmit | 1 | routes-typeapproval-summaryandsubmit--editable | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/summaryAndSubmitProps.ts#default`,
          }),
          ` | nonvisual | default
| 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/supportingDocumentsHelpers.ts#getFailedFileErrors`,
          }),
          ` |
nonvisual | getFailedFileErrors | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/supportingDocumentsHelpers.ts#handleAlertScroll`,
          }),
          ` |
nonvisual | handleAlertScroll | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/supportingDocumentsProps.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#ApplicationAndInstrumentStepDto`,
          }),
          ` | nonvisual |
ApplicationAndInstrumentStepDto | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#AttachmentFunction`,
          }),
          ` | nonvisual |
AttachmentFunction | 0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#FileStatus`,
          }),
          `
| nonvisual | FileStatus | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#PatternApprovalDashboard`,
          }),
          ` | nonvisual |
PatternApprovalDashboard | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#RequestForPatternApprovalSummaryDto`,
          }),
          ` |
nonvisual | RequestForPatternApprovalSummaryDto | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#SinglePageFormProps`,
          }),
          ` | nonvisual |
SinglePageFormProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#SinglePageFormValues`,
          }),
          ` | nonvisual |
SinglePageFormValues | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#TAApplicationAndInstrumentProps`,
          }),
          ` | nonvisual |
TAApplicationAndInstrumentProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#TAOrganisationAndContactProps`,
          }),
          ` | nonvisual |
TAOrganisationAndContactProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#TASummaryProps`,
          }),
          ` | nonvisual | TASummaryProps |
0 | none | | `,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#TASupportingDocumentsProps`,
          }),
          ` |
nonvisual | TASupportingDocumentsProps | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/types.ts#ValidationMessages`,
          }),
          ` | nonvisual |
ValidationMessages | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#applicationAndInstrumentSaveValidation`,
          }),
          ` |
nonvisual | applicationAndInstrumentSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#applicationAndInstrumentSubmitValidation`,
          }),
          `
| nonvisual | applicationAndInstrumentSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#organisationAndContactSaveValidation`,
          }),
          ` |
nonvisual | organisationAndContactSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#organisationAndContactSubmitValidation`,
          }),
          ` |
nonvisual | organisationAndContactSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#patternApprovalOrgAndContactSaveValidation`,
          }),
          `
| nonvisual | patternApprovalOrgAndContactSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#patternApprovalOrgAndContactSubmitValidation`,
          }),
          `
| nonvisual | patternApprovalOrgAndContactSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#summaryAndSaveValidation`,
          }),
          ` | nonvisual |
summaryAndSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#summaryAndSubmitValidation`,
          }),
          ` | nonvisual |
summaryAndSubmitValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#supportingDocsSaveValidation`,
          }),
          ` | nonvisual
| supportingDocsSaveValidation | 0 | none | |
`,
          (0, u.jsx)(t.code, {
            children: `ClientApp/src/routes/ta/validation.ts#supportingDocsSubmitValidation`,
          }),
          ` |
nonvisual | supportingDocsSubmitValidation | 0 | none |`,
        ],
      }),
      `
`,
    ],
  });
}
function l(e = {}) {
  let { wrapper: t } = { ...i(), ...e.components };
  return t ? (0, u.jsx)(t, { ...e, children: (0, u.jsx)(c, { ...e }) }) : c(e);
}
var u;
function d() {
  return (d = e(() => {
    ((u = t()), a(), n(), o());
  }))();
}
d();
export { l as default };
