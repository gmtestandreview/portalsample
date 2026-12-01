'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { b as n, m as r } from './blocks-L7k6zN4Q.js';
import { i, r as a } from './react-B9xLkbvg.js';
import { n as o, t as s } from './DocsTable-DMKR4LzW.js';
function c(e) {
  let t = {
    blockquote: `blockquote`,
    code: `code`,
    em: `em`,
    h1: `h1`,
    h2: `h2`,
    h3: `h3`,
    li: `li`,
    ol: `ol`,
    p: `p`,
    strong: `strong`,
    ul: `ul`,
    ...i(),
    ...e.components,
  };
  return (0, u.jsxs)(u.Fragment, {
    children: [
      (0, u.jsx)(r, { title: `Migration/Coverage Matrix` }),
      `
`,
      (0, u.jsx)(t.h1, { id: `coverage-matrix`, children: `Coverage Matrix` }),
      `
`,
      (0, u.jsx)(t.p, {
        children: (0, u.jsx)(t.strong, {
          children: `Concrete Storybook coverage matrix for the current UI and the remaining work
before migration can be called Storybook-complete.`,
        }),
      }),
      `
`,
      (0, u.jsx)(t.p, {
        children: `This page compares the real application surface in code with the current
Storybook surface. It is the execution baseline for completing the Storybook
uplift before migration.`,
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `current-baseline`,
        children: `Current Baseline`,
      }),
      `
`,
      (0, u.jsx)(s, {
        headers: [`Measure`, `Current state`],
        rows: [
          ['Route paths in `ClientApp/src/App.tsx`', '`41`'],
          [`Routes mapped to executable BDD scenarios`, '`41 / 41 (100%)`'],
          ['Route families under `ClientApp/src/routes`', '`15`'],
          [
            'Top-level component families under `ClientApp/src/components`',
            '`49`',
          ],
          ['Story files under `ClientApp/src`', '`132`'],
          ['MDX docs pages under `ClientApp/src`', '`10`'],
          [`Route-level interactive stories`, '`31`'],
        ],
      }),
      `
`,
      (0, u.jsxs)(t.blockquote, {
        children: [
          `
`,
          (0, u.jsxs)(t.p, {
            children: [
              (0, u.jsx)(t.strong, {
                children: `Family-level Storybook coverage is not closure evidence.`,
              }),
              ` The recursive
source validator is authoritative for the current denominator, and source mode
remains pending until every discovered export has a reviewed claim with
meaningful state evidence. Import reachability and story totals are reported
as candidates only.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `executable-route-traceability`,
        children: `Executable Route Traceability`,
      }),
      `
`,
      (0, u.jsxs)(t.p, {
        children: [
          (0, u.jsx)(t.code, { children: `tests/e2e/route-coverage.ts` }),
          ` is the source of truth for router-path coverage.
`,
          (0, u.jsx)(t.code, {
            children: `tests/unit/e2e/routeCoverage.test.ts`,
          }),
          ` compares it with `,
          (0, u.jsx)(t.code, { children: `ClientApp/src/App.tsx` }),
          `.
Storybook coverage remains valid for isolated rendering states, while critical
mutating workflows require `,
          (0, u.jsx)(t.code, { children: `app-bdd` }),
          ` scenarios.`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `route-coverage-matrix`,
        children: `Route Coverage Matrix`,
      }),
      `
`,
      (0, u.jsx)(s, {
        headers: [
          `Route area`,
          `Exists in code`,
          `In Storybook now`,
          `Missing before complete`,
        ],
        rows: [
          [
            `Public shell and content`,
            '`/`, `/help-guide`, `/help-guide/how-to-setup-access`, `/help-guide/faqs`, `/sign-out-helper`',
            '`Routes/Home/GetStarted`, `Routes/HelpGuide`, and `Routes/HelpGuide/Details` cover the public landing and help content surface',
            `Optional extra content permutations only`,
          ],
          [
            `Dashboard`,
            '`/dashboard` plus dashboard-only list, filter, pagination, welcome, tile, and status surfaces',
            '`Routes/Dashboard` covers populated, empty, and notification/filter states; supporting request-card stories still exist',
            `Optional modal-interrupted and explicit service-error permutations only`,
          ],
          [
            `Account flows`,
            '`/create-account/*`, `/update-organisation/:id/*`, `/add-branch/*`, `/success-creating-account`',
            '`Routes/Account/CreateAccountStep` plus `Routes/Account/AccountCreated` cover step, validation, and terminal success states',
            `Update-account and add-branch can be added later if migration scope expands inside this family`,
          ],
          [
            `Contact flows`,
            '`/create-contact`, `/update-contact/*`',
            '`Routes/Contact/ContactDetailsStep` covers normal and validation variants',
            `Update-contact shell can be added later if migration scope requires it`,
          ],
          [
            'Request for quote flows (`requestForQuote`)',
            '`/request-for-quote-create`, `/request-for-quote-copy/:id/*`, `/request-for-quote/:id/*`, `/request-for-quote/:id/view-summary/*`, `/request-for-quote-success/:id/*`',
            '`Routes/RequestForQuote` plus `Routes/RequestForQuote/RequestCreated` cover form, validation, and success states',
            `Optional copy/read-only-summary/review permutations only`,
          ],
          [
            'Accept quote flows (`acceptQuote`)',
            '`/accept-quote-create/:id/*`, `/accept-quote/:id/*`, `/submitted-success/:id/*`',
            '`Routes/AcceptQuote` plus `Routes/AcceptQuote/SubmittedSuccess` cover form, payment-term variant, and success states',
            `Optional delivery/return and summary/accept permutations only`,
          ],
          [
            `Quotation detail`,
            '`/quotation/:id/*`',
            '`Routes/Quotation` covers active and expired/no-delivery variants',
            `Optional additional action states only`,
          ],
          [
            'Measurement reports (`measurementReport`)',
            '`/instrument-reports/:id/*`, `/report/:id/*`',
            '`Routes/MeasurementReport` covers standard and file-error variants',
            `Optional list/index permutations only`,
          ],
          [
            `Services catalogue`,
            '`/services-we-offer`',
            '`Routes/ServicesWeOffer` covers the authenticated services catalogue',
            `Secondary service-card variants are still missing if migration expands that surface`,
          ],
          [
            'Pattern/type approval (`ta`)',
            '`/dashboard-ta`, `/ta/type-approval-create-pre`, `/ta/type-approval-create`, `/ta/:id/*`, `/ta/type-approval-success/:id/*`, `/ta/:id/manage`',
            'Isolated-render stories cover `DashboardTypeApproval`, `PreApplication`, the wizard steps (`ApplicationAndInstrument`, `OrganisationAndContact`, `SupportingDocuments`, `SummaryAndSubmit`), `InstrumentInfoPanel`, and the manage tabs (`ApplicationDetails`, `ApplicationDocuments`, `ApplicationMessages`); app BDD covers creation through submission and submitted-application management',
            `Optional error and alternate application-type permutations only`,
          ],
          [
            `Auth entry and exit`,
            '`/sign-in`, `/sign-out`',
            '`Routes/Auth` covers sign-in loading, sign-out loading, and sign-out completion — `sign-out` and `sign-out-helper` route families have no dedicated story files; their behavior is fully covered by `Routes/Auth`',
            `None`,
          ],
          [
            `Error and gate routes`,
            '`/server-error`, `/conflict`, `/forbidden`, `/no-longer-available`, `/unprocessable`, `/precondition-failed`, `/service-unavailable`, `/not-found`, `*`',
            '`Routes/ErrorStates` covers each HTTP-state surface',
            `Precondition wrapper redirects remain documented structurally rather than rendered as browser redirects`,
          ],
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `explicit-route-family-exclusions`,
        children: `Explicit Route-Family Exclusions`,
      }),
      `
`,
      (0, u.jsxs)(t.p, {
        children: [
          `The following route families exist under `,
          (0, u.jsx)(t.code, { children: `ClientApp/src/routes/` }),
          ` but have no
standalone `,
          (0, u.jsx)(t.em, { children: `rendered route UI` }),
          ` of their own, so they carry no dedicated
route-level story. Each is intentional and documented here so the coverage drift
test can pass.`,
        ],
      }),
      `
`,
      (0, u.jsx)(s, {
        headers: [`Route family`, `Exclusion reason`],
        rows: [
          [
            '`sign-out`',
            'Behavior (MSAL logout and redirect) is fully covered by `Routes/Auth` stories in the `sign-in` family',
          ],
          [
            '`sign-out-helper`',
            `Helper redirect that completes MSAL logout handshake; requires live MSAL context and is not practical as a story`,
          ],
          [
            '`common`',
            'Shared utilities and constants (`errorRoutes.ts`, `dashboardNotifications.ts`, `enums.ts`, `constants.ts`, `helperFunctions.ts`); `Routes/ErrorStates` covers the rendered error surfaces; no standalone route UI',
          ],
        ],
      }),
      `
`,
      (0, u.jsxs)(t.blockquote, {
        children: [
          `
`,
          (0, u.jsxs)(t.p, {
            children: [
              (0, u.jsx)(t.code, { children: `preConditions` }),
              ` and `,
              (0, u.jsx)(t.code, { children: `ta` }),
              ` were previously listed here as having no story files.
Both now have isolated-render stories (`,
              (0, u.jsx)(t.code, { children: `Routes/PreConditions` }),
              `, and the
`,
              (0, u.jsx)(t.code, { children: `Routes/TypeApproval/*` }),
              ` family). The Type Approval routes also have
deterministic app-BDD coverage for application creation, submission, details,
documents, and messages. No declared route remains excluded from executable
BDD traceability.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `component-coverage-matrix`,
        children: `Component Coverage Matrix`,
      }),
      `
`,
      (0, u.jsx)(t.p, { children: `Status definitions:` }),
      `
`,
      (0, u.jsxs)(t.ul, {
        children: [
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              (0, u.jsx)(t.code, { children: `Interactive` }),
              `: dedicated stories exist`,
            ],
          }),
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              (0, u.jsx)(t.code, { children: `Docs only` }),
              `: covered by migration inventory docs but not by a family story`,
            ],
          }),
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              (0, u.jsx)(t.code, { children: `None` }),
              `: no meaningful Storybook representation yet`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(s, {
        headers: [
          `Component family`,
          `Exists in code`,
          `Storybook status`,
          `Missing before complete`,
        ],
        rows: [
          [
            '`Accordion`',
            `Expand/collapse content blocks`,
            '`Interactive`',
            `Add route-context examples if accordion behaviour is route-critical`,
          ],
          [
            '`Alert`',
            `Notification surfaces`,
            '`Interactive`',
            `Add server-state and inline-form error variants`,
          ],
          [
            '`App`',
            `Reusable application composition examples`,
            '`Interactive`',
            `Keep examples focused on reusable composition rather than duplicating route stories`,
          ],
          [
            '`AriaComponents`',
            `React Aria component evaluations`,
            '`Interactive`',
            `Compare accessibility, states, and NMI-theme fit before adoption`,
          ],
          [
            '`BodyText`',
            `Typography helper`,
            '`Interactive`',
            `Low priority; keep aligned with style guide`,
          ],
          [
            '`Breadcrumb`',
            `Route breadcrumb navigation`,
            '`Interactive`',
            `Add long-path and truncation examples if used in migrated shells`,
          ],
          [
            '`Buttons`',
            `Primary, secondary, link, edit, grouped actions`,
            '`Interactive`',
            `Add broader destructive/loading/disabled state coverage if migration parity reviews need it`,
          ],
          [
            '`Calendar`',
            `Accessible calendar evaluation`,
            '`Interactive`',
            `Validate NMI-theme fit and date interaction before adoption`,
          ],
          [
            '`ColorArea`',
            `Two-dimensional colour selection evaluation`,
            '`Interactive`',
            `Retain as an adoption evaluation rather than a portal primitive`,
          ],
          [
            '`ColorField`',
            `Editable colour value evaluation`,
            '`Interactive`',
            `Retain as an adoption evaluation rather than a portal primitive`,
          ],
          [
            '`ColorPicker`',
            `Composed colour picker evaluation`,
            '`Interactive`',
            `Retain as an adoption evaluation rather than a portal primitive`,
          ],
          [
            '`ColorSlider`',
            `Single-channel colour adjustment evaluation`,
            '`Interactive`',
            `Retain as an adoption evaluation rather than a portal primitive`,
          ],
          [
            '`ColorSwatch`',
            `Colour swatch and picker evaluation`,
            '`Interactive`',
            `Retain as an adoption evaluation rather than a portal primitive`,
          ],
          [
            '`ColorThumb`',
            `Colour selection thumb evaluation`,
            '`Interactive`',
            `Retain as an adoption evaluation rather than a portal primitive`,
          ],
          [
            '`ColorWheel`',
            `Hue wheel evaluation`,
            '`Interactive`',
            `Retain as an adoption evaluation rather than a portal primitive`,
          ],
          [
            '`ComboBox`',
            `Accessible combobox evaluation`,
            '`Interactive`',
            `Compare with existing NMI lookup and select patterns before adoption`,
          ],
          [
            '`CommandPalette`',
            `Searchable command palette evaluation`,
            '`Interactive`',
            `Retain as an evaluation until a portal use case is approved`,
          ],
          [
            '`Dialog`',
            `Accessible dialog evaluation`,
            '`Interactive`',
            `Compare focus management with existing NMI modals before adoption`,
          ],
          [
            '`Disclosure`',
            `Expand/collapse disclosure evaluation`,
            '`Interactive`',
            `Compare with existing NMI accordion semantics before adoption`,
          ],
          [
            '`DisclosureGroup`',
            `Grouped disclosure evaluation`,
            '`Interactive`',
            `Compare with existing NMI accordion semantics before adoption`,
          ],
          [
            '`DropZone`',
            `Accessible drag-and-drop target evaluation`,
            '`Interactive`',
            `Compare with existing attachment flows before adoption`,
          ],
          [
            '`ErrorBoundary`',
            `Runtime failure containment`,
            '`Interactive`',
            `Add route-shell and async failure examples`,
          ],
          [
            '`forms`',
            `React Hook Form wrappers, wizard engine, prompts, banners, summaries`,
            '`Interactive`',
            'Add sub-surface stories for `ErrorSummary`, `FormBanner`, `SaveAndExitButton`, `UnsavedFormPrompt`, and `CommonForms`',
          ],
          [
            '`HeaderIntroText`',
            `Introductory content blocks`,
            '`Interactive`',
            `Add content variants if used across multiple flows`,
          ],
          [
            '`InTextLink`',
            `Text-link primitive`,
            '`Interactive`',
            `Low priority`,
          ],
          [
            '`modals`',
            `Branch, confirmation, delete, terms, content modals`,
            '`Interactive`',
            `Add separate stories per modal with real trigger and state variants`,
          ],
          [
            '`nmiicon`',
            `NMI icon component surface`,
            '`Docs only`',
            `Add a dedicated icon story if the component becomes part of the migrated UI`,
          ],
          [
            '`RequestList`',
            `Dashboard request/instrument cards`,
            '`Interactive`',
            `Add empty, mixed-status, and dense-data sets`,
          ],
          [
            '`Actions`',
            `Shared action renderers`,
            '`Interactive`',
            `Add flow-specific action combinations only if route reviews expose missing affordances`,
          ],
          [
            '`BlockUISpinner`',
            `Loading overlays`,
            '`Interactive`',
            `Add delayed-loading or nested-overlay variants only if those states appear in migrated flows`,
          ],
          [
            '`Footer`',
            `Public footer and policy links`,
            '`Interactive`',
            `Add modal-open states and help-guide link assertions if needed`,
          ],
          [
            '`get-started`',
            `Entry CTA content`,
            '`Interactive`',
            `Add additional notification permutations only if needed`,
          ],
          [
            '`GridLists`',
            `Accessible interactive grid-list evaluation`,
            '`Interactive`',
            `Retain as an evaluation until a portal use case is approved`,
          ],
          [
            '`Header`',
            `Brand, nav, env badge, auth-aware links`,
            '`Interactive`',
            `Add explicit environment-banner and overflow states if needed`,
          ],
          [
            '`Icons`',
            `Shared icons`,
            '`Interactive`',
            `Expand to a larger icon catalog only if icon refactor or replacement work starts`,
          ],
          [
            '`Inputs`',
            `Text, number, select, date, lookup, autosuggest, readonly, checkbox, radio`,
            '`Interactive`',
            `Expand coverage to lookup, autosuggest, date, and validation-edge states`,
          ],
          [
            '`Layout`',
            `Global shell`,
            '`Interactive`',
            `Add route-specific shell compositions if migration needs shell snapshots`,
          ],
          [
            '`Pagination`',
            `Paging controls`,
            '`Interactive`',
            `Add first-page and last-page edge-state assertions if needed`,
          ],
          [
            '`PaginationHeader`',
            `Result-range summary`,
            '`Interactive`',
            `Add table-coupled variants only if paginated data views expand during migration`,
          ],
          [
            '`Pill`',
            `Status rendering`,
            '`Interactive`',
            `Expand to every live enum variant and odd-string fallback cases`,
          ],
          [
            '`Progress`',
            `Upload progress bars and file-transfer status`,
            '`Interactive`',
            '`ProgressBar` and `ProgressFileList` now have stories covering progress states and the cancel interaction; add further transfer-state permutations only if needed',
          ],
          [
            '`reactaria_components`',
            `Shared React Aria evaluation support components`,
            '`Interactive`',
            `Keep evaluation helpers aligned with their consumer stories and NMI theme`,
          ],
          [
            '`RouteLeavingGuard`',
            `Unsaved navigation guard`,
            '`Interactive`',
            `Four harness stories: Idle, InterceptedNavigation, CustomCopy, and ProceedAfterConfirm — browser refresh/close protection is intentionally out of scope (see Migration Risks)`,
          ],
          [
            '`SearchFilter`',
            `Dashboard search and filtering`,
            '`Interactive`',
            `Add explicit filter-menu variants and persisted-state cases`,
          ],
          [
            '`SlateEditor`',
            `Rich-text editing surface`,
            '`Interactive`',
            `Populated and empty stories cover the toolbar, send action, and live character counter; add mark-toggle interaction depth if rich-text authoring is migrated`,
          ],
          [
            '`SteppedNavigation`',
            `Step-status display`,
            '`Interactive`',
            `Add not-started and non-interactive variants`,
          ],
          [
            '`SummaryDisplay`',
            `Read-only review fields`,
            '`Interactive`',
            `Add missing empty-value and custom-body variants`,
          ],
          [
            '`tiles`',
            `Dashboard pathway cards`,
            '`Interactive`',
            `Add digital-identity and dense-grid variants`,
          ],
          [
            '`Utilities`',
            `Skip links, contact helpers, PDF/view actions, hooks`,
            '`Interactive`',
            `Keep non-visual hooks/utilities documented rather than forcing story coverage`,
          ],
          [
            '`Welcome`',
            `Authenticated welcome banner`,
            '`Interactive`',
            `Add first-time-user and missing-name states`,
          ],
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `platform-coverage-matrix`,
        children: `Platform Coverage Matrix`,
      }),
      `
`,
      (0, u.jsx)(s, {
        headers: [
          `Area`,
          `Exists in code`,
          `In Storybook now`,
          `Missing before complete`,
        ],
        rows: [
          [
            `Authentication`,
            '`authConfig.ts`, `AccountProvider.tsx`, `AuthenticatedElement.tsx`, `hooks.tsx`, `accountContext.tsx`',
            '`Migration/Authentication` docs plus shared auth harness and `Routes/Auth` stories',
            `Keep redirect-heavy precondition mechanics documented rather than fully simulated`,
          ],
          [
            `Validation schemas`,
            '`common.ts`, `addressValidation.ts`, `contactValidation.ts`, route-level validation files, Yup extensions',
            '`Migration/Validation` docs page plus generic form stories',
            `Schema-adjacent stories or tests showing custom validator behaviour in real form fields`,
          ],
          [
            `Assets and media`,
            `SVGs, fonts, global styles, print stylesheet, MSW worker`,
            '`Migration/Assets and Media` docs page only',
            `Asset preview stories for branded SVGs, font tokens, and any reusable media treatment used by screens`,
          ],
          [
            `Storybook configuration`,
            '`.storybook/*`, global styles, MSW static dir, autodocs',
            'Intro/style-guide docs plus shared provider harnesses and fixtures in `static/js/storybook/storybookHarness.tsx` and `storybookFixtures.ts`',
            `Add narrower scenario builders only if route coverage starts duplicating setup again`,
          ],
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, { id: `phase-status`, children: `Phase Status` }),
      `
`,
      (0, u.jsx)(s, {
        headers: [`Phase`, `Status`, `Notes`],
        rows: [
          [
            `Phase 1: Foundation`,
            `Implemented, pending closure`,
            `Shared router/auth/account/modal/RHF harness and reusable fixtures are in place; route-harness tests provide capability evidence`,
          ],
          [
            `Phase 2: Design System and Shared UI`,
            `Partially evidenced`,
            `Focused stories cover selected interactive states; recursive source claims and remaining state reviews are still required`,
          ],
          [
            `Phase 3: Route Flows`,
            `Partially evidenced`,
            `Existing route stories and BDD scenarios remain useful evidence, but they do not replace per-export source claims or current receipts`,
          ],
          [
            `Phase 4: Closure`,
            `Open`,
            `Coverage drift, source-claim completeness, generated references, freeze, and current MCP receipts must pass before closure`,
          ],
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `migration-risks-to-track`,
        children: `Migration Risks To Track`,
      }),
      `
`,
      (0, u.jsxs)(t.ul, {
        children: [
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              (0, u.jsx)(t.code, { children: `AuthenticatedElement` }),
              ` and `,
              (0, u.jsx)(t.code, { children: `PreConditions` }),
              ` drive several route outcomes that
are not visible from route paths alone, including branch selection, terms
acceptance, and forced account/contact completion.`,
            ],
          }),
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              `Browser refresh/close protection is intentionally absent from
`,
              (0, u.jsx)(t.code, { children: `RouteLeavingGuard` }),
              `; the `,
              (0, u.jsx)(t.code, { children: `onbeforeunload` }),
              ` handler is commented out. Any future
decision to restore it requires updating `,
              (0, u.jsx)(t.code, { children: `UnsavedFormPrompt` }),
              `, the guard
stories, and the explicit exclusion note in the Component Coverage Matrix row
above.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `completion-definition`,
        children: `Completion Definition`,
      }),
      `
`,
      (0, u.jsx)(t.p, {
        children: `Storybook coverage is complete for migration only when all of the following are
true:`,
      }),
      `
`,
      (0, u.jsxs)(t.ol, {
        children: [
          `
`,
          (0, u.jsx)(t.li, {
            children: `Every user-visible route family has at least one route-level story that shows
the real shell, realistic mocked data, and core empty/error/success states.`,
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `Every shared component family that renders user-facing UI has either
dedicated stories or an explicit “not needed in Storybook” decision.`,
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `Authentication, validation, and guard behaviour are represented by documented
harness stories where direct browser redirects are not practical.`,
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `Dashboard, RFQ, account, contact, quote-acceptance, quotation, and
measurement-report flows all have scenario coverage for their dominant
states.`,
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `Storybook becomes the canonical place to review migration parity for layout,
states, content hierarchy, and interaction affordances.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.p, {
        children: `The threshold is not yet met. The current recursive source gate and closure
receipts are the release criteria; family-level story presence is not a
substitute.`,
      }),
      `
`,
      (0, u.jsx)(t.h2, {
        id: `plan-to-reach-full-coverage`,
        children: `Plan to Reach Full Coverage`,
      }),
      `
`,
      (0, u.jsx)(t.h3, {
        id: `phase-1-foundation`,
        children: `Phase 1: Foundation`,
      }),
      `
`,
      (0, u.jsxs)(t.ul, {
        children: [
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              `Harness capability is implemented in
`,
              (0, u.jsx)(t.code, {
                children: `ClientApp/src/storybook/storybookHarness.tsx`,
              }),
              `; source and route closure
remain pending.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.h3, {
        id: `phase-2-design-system-and-shared-ui`,
        children: `Phase 2: Design System and Shared UI`,
      }),
      `
`,
      (0, u.jsxs)(t.ul, {
        children: [
          `
`,
          (0, u.jsxs)(t.li, {
            children: [
              `Focused evidence exists for selected families including `,
              (0, u.jsx)(t.code, { children: `Inputs` }),
              `, `,
              (0, u.jsx)(t.code, { children: `Buttons` }),
              `,
forms, and route consumers.`,
            ],
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `Recursive export classification, meaningful state claims, and remaining
edge-state reviews are still open.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.h3, {
        id: `phase-3-route-flows`,
        children: `Phase 3: Route Flows`,
      }),
      `
`,
      (0, u.jsxs)(t.ul, {
        children: [
          `
`,
          (0, u.jsx)(t.li, {
            children: `Existing dashboard, home/get-started, help, auth, account, contact, RFQ,
accept-quote, quotation, measurement-report, success, and error stories remain
retained evidence.`,
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `MSW-backed contracts are exercised by focused stories, while route-harness
isolation and current receipt coverage remain incomplete.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, u.jsx)(t.h3, { id: `phase-4-closure`, children: `Phase 4: Closure` }),
      `
`,
      (0, u.jsxs)(t.ul, {
        children: [
          `
`,
          (0, u.jsx)(t.li, {
            children: `Coverage drift remains one input to closure, not proof of complete source
evidence.`,
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `Route-family exclusions remain documented, but each must still have an
explicit manifest rationale.`,
          }),
          `
`,
          (0, u.jsx)(t.li, {
            children: `The migration-readiness gate and serial closure launcher remain open work;
passing focused story tests does not qualify closure.`,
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
      (0, u.jsx)(t.p, {
        children: ` Total records: 466 Renderable
records: 174 Nonvisual records: 292 Component records: 247 Route records: 219`,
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
