'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { b as n, m as r } from './blocks-L7k6zN4Q.js';
import { i, r as a } from './react-B9xLkbvg.js';
function o(e) {
  let t = {
    code: `code`,
    h1: `h1`,
    h2: `h2`,
    li: `li`,
    p: `p`,
    strong: `strong`,
    table: `table`,
    tbody: `tbody`,
    td: `td`,
    th: `th`,
    thead: `thead`,
    tr: `tr`,
    ul: `ul`,
    ...i(),
    ...e.components,
  };
  return (0, c.jsxs)(c.Fragment, {
    children: [
      (0, c.jsx)(r, { title: `Migration/Components` }),
      `
`,
      (0, c.jsx)(t.h1, { id: `components`, children: `Components` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: (0, c.jsxs)(t.strong, {
          children: [
            `Component taxonomy and Storybook coverage surface under
`,
            (0, c.jsx)(t.code, { children: `ClientApp/src/components` }),
            `.`,
          ],
        }),
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `storybook-evidence-boundary`,
        children: `Storybook evidence boundary`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The legacy `,
          (0, c.jsx)(t.code, { children: `StatusPill` }),
          ` documentation and story IDs under `,
          (0, c.jsx)(t.code, { children: `components-pill` }),
          `
describe the portal component. They are separate from React Aria wrapper API
contracts and must not be used as evidence for those contracts.`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `component-families`,
        children: `Component Families`,
      }),
      `
`,
      (0, c.jsxs)(t.table, {
        children: [
          (0, c.jsx)(t.thead, {
            children: (0, c.jsxs)(t.tr, {
              children: [
                (0, c.jsx)(t.th, { children: `Family` }),
                (0, c.jsx)(t.th, { children: `Purpose` }),
              ],
            }),
          }),
          (0, c.jsxs)(t.tbody, {
            children: [
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Accordion` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Expand/collapse content blocks`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Actions` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Shared action renderers` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Alert` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Notification and dismissible alert surfaces`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `App` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Reusable application composition examples`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `AriaComponents`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `React Aria component evaluation stories`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `BlockUISpinner`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Full-screen and local busy overlays`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `BodyText` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Typography helper` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Breadcrumb` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Route breadcrumb navigation` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Buttons` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Primary, secondary, link, edit, grouped actions`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Calendar` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Accessible calendar evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ColorArea` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Two-dimensional colour selection evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ColorField` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Editable colour value evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ColorPicker` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Composed colour picker evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ColorSlider` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Single-channel colour adjustment evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ColorSwatch` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Colour swatch and picker evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ColorThumb` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Colour selection thumb evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ColorWheel` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Hue wheel evaluation` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ComboBox` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Accessible combobox evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `CommandPalette`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Searchable command palette evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Dialog` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Accessible dialog evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Disclosure` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Expand/collapse disclosure evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `DisclosureGroup`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Grouped disclosure evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `DropZone` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Accessible drag-and-drop target evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `ErrorBoundary` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Render isolation and telemetry reporting`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Footer` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Public policy and footer content`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `forms` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `React Hook Form wrappers, wizard engine, summaries, prompts, banners`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `get-started` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Auth-aware entry CTA content`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `GridLists` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Accessible interactive grid-list evaluation`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Header` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Brand, nav, environment badge, auth-aware links`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `HeaderIntroText`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Section introduction content`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Icons` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Shared icon components` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Inputs` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Text, textarea, select, radio, checkbox, number, date, lookup inputs`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `InTextLink` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Text-link primitive` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Layout` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Global public shell wrapper` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `modals` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Branch, confirmation, content, delete, and terms modals`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `nmiicon` }),
                  }),
                  (0, c.jsx)(t.td, { children: `NMI icon component surface` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Pagination` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Paging controls and visible-range logic`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `PaginationHeader`,
                    }),
                  }),
                  (0, c.jsx)(t.td, { children: `Range summary display` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Pill` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Status and quote pill treatments`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Progress` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Upload progress bars and file-transfer status`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `reactaria_components`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Shared React Aria evaluation support components`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `RequestList` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Dashboard request/instrument list items`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `RouteLeavingGuard`,
                    }),
                  }),
                  (0, c.jsx)(t.td, { children: `Navigation blocking guard` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `SearchFilter` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Dashboard filtering and search controls`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `SlateEditor` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Rich-text editing surface` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `SteppedNavigation`,
                    }),
                  }),
                  (0, c.jsx)(t.td, { children: `Step-status navigation` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `SummaryDisplay`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Read-only field/value review surface`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `tiles` }),
                  }),
                  (0, c.jsx)(t.td, { children: `Dashboard pathway cards` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Utilities` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Hash links, skip links, PDF actions, hooks, contact helpers`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `Welcome` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Authenticated welcome banner`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `existing-interactive-story-coverage`,
        children: `Existing Interactive Story Coverage`,
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `All top-level component families are represented in the migration inventory. The
generated Storybook index and CI gates provide the authoritative current story
total. Notable interactive coverage includes:`,
      }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `Accordion` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `Alert` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `BodyText` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `Breadcrumb` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `Buttons/PrimaryButton` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, {
              children: `Buttons/SecondaryButton`,
            }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `ErrorBoundary` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `forms/Forms` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `forms/WizardForm` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `HeaderIntroText` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `InTextLink` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `modals` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `RequestList/Dashboard` }),
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `Inputs` }),
              `, including attachment and autosuggest variants`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `Progress/ProgressBar` }),
              ` and `,
              (0, c.jsx)(t.code, { children: `Progress/ProgressFileList` }),
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `SearchFilter` }),
              `, including Type Approval filters`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `SlateEditor` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `RouteLeavingGuard` }),
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `Header` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Footer` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Layout` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Pagination` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Pill` }),
              `, and `,
              (0, c.jsx)(t.code, { children: `Utilities` }),
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `migration-notes`, children: `Migration Notes` }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `forms` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Inputs` }),
              `, `,
              (0, c.jsx)(t.code, { children: `modals` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Header` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Footer` }),
              `, and `,
              (0, c.jsx)(t.code, { children: `Layout` }),
              ` are the highest
value component families because they define most route-level composition.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `Utilities` }),
              ` and `,
              (0, c.jsx)(t.code, { children: `RouteLeavingGuard` }),
              ` should remain documented even when they
are not visually rich, because they affect behaviour during migration.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              (0, c.jsx)(t.code, { children: `RequestList` }),
              `, `,
              (0, c.jsx)(t.code, { children: `SearchFilter` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Pagination` }),
              `, and `,
              (0, c.jsx)(t.code, { children: `Pill` }),
              ` encode dashboard state
semantics that should not be re-invented during a design-system rewrite.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Type Approval migration also depends on `,
              (0, c.jsx)(t.code, { children: `Inputs/Attachment` }),
              `,
`,
              (0, c.jsx)(t.code, {
                children: `Inputs/CertificateNumberLookup`,
              }),
              `, `,
              (0, c.jsx)(t.code, { children: `Inputs/CheckboxGroup` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Progress` }),
              `,
`,
              (0, c.jsx)(t.code, { children: `RequestList/paRequestItem` }),
              `, `,
              (0, c.jsx)(t.code, { children: `SearchFilter/TypeApproval` }),
              `, and `,
              (0, c.jsx)(t.code, { children: `SlateEditor` }),
              `.`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `generated-coverage-inventory`,
        children: `Generated coverage inventory`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          ` | Source/export | Classification |
Owner | Required states | Story IDs | | --- | --- | --- | ---: | --- | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Accordion/index.tsx#CustomAccordion`,
          }),
          ` | direct |
CustomAccordion | 1 | components-accordion--single-section | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Accordion/index.tsx#CustomAccordionBody`,
          }),
          ` | direct |
CustomAccordionBody | 1 | components-accordion--single-section | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Accordion/types.ts#CustomAccordionBodyProps`,
          }),
          ` |
nonvisual | CustomAccordionBodyProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Accordion/types.ts#CustomAccordionProps`,
          }),
          ` | nonvisual |
CustomAccordionProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Actions/index.tsx#DropdownActionItem`,
          }),
          ` | nonvisual |
DropdownActionItem | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Actions/index.tsx#default`,
          }),
          ` | direct | Actions | 2 |
components-actions--text-button, components-actions--icon-button | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Alert/NotificationMessage.tsx#default`,
          }),
          ` | direct |
NotificationMessage | 1 | components-alert-notificationmessage--success | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Alert/index.tsx#AlertError`,
          }),
          ` | direct | AlertError | 1
| components-alert--error-dismissible | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Alert/index.tsx#AlertInfo`,
          }),
          ` | direct | AlertInfo | 1 |
components-alert--info | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Alert/index.tsx#AlertSuccess`,
          }),
          ` | direct | AlertSuccess
| 1 | components-alert--success | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Alert/index.tsx#AlertWarning`,
          }),
          ` | direct | AlertWarning
| 1 | components-alert--warning | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Alert/types.ts#AlertProps`,
          }),
          ` | nonvisual | AlertProps |
0 | none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Alert/types.ts#BaseAlertProps`,
          }),
          ` |
nonvisual | BaseAlertProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Alert/types.ts#NotificationMessageProps`,
          }),
          ` | nonvisual |
NotificationMessageProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/BlockUISpinner/index.tsx#default`,
          }),
          ` | consumer | default
| 1 | components-inputs-attachment-rhfattachment--empty-uploader | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/BodyText/index.tsx#BodyTextProps`,
          }),
          ` | nonvisual |
BodyTextProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/BodyText/index.tsx#default`,
          }),
          ` | consumer | default | 1 |
routes-dashboard-dashboardtypeapproval--shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Breadcrumb/index.tsx#CustomBreadcrumbItem`,
          }),
          ` | nonvisual
| CustomBreadcrumbItem | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Breadcrumb/index.tsx#CustomBreadcrumbProps`,
          }),
          ` |
nonvisual | CustomBreadcrumbProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Breadcrumb/index.tsx#default`,
          }),
          ` | direct | Breadcrumb |
1 | components-breadcrumb--three-levels | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/BackToDashboardButton/index.tsx#BackToDashboardButtonProps`,
          }),
          `
| nonvisual | BackToDashboardButtonProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/BackToDashboardButton/index.tsx#default`,
          }),
          ` |
direct | default | 1 | components-buttons-backtodashboardbutton--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/ButtonGroup/index.tsx#ButtonGroupProps`,
          }),
          ` |
nonvisual | ButtonGroupProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/ButtonGroup/index.tsx#default`,
          }),
          ` | direct |
Breadth | 1 | components-buttons-breadth--grouped-actions | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/EditButton/index.tsx#EditButtonProps`,
          }),
          ` |
nonvisual | EditButtonProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/EditButton/index.tsx#default`,
          }),
          ` | direct |
Breadth | 1 | components-buttons-breadth--edit-section | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/LinkButton/index.tsx#default`,
          }),
          ` | direct |
Breadth | 2 | components-buttons-breadth--grouped-actions,
components-buttons-breadth--grouped-actions-keyboard-navigation | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/PrimaryButton/index.tsx#PrimaryButtonProps`,
          }),
          ` |
nonvisual | PrimaryButtonProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/PrimaryButton/index.tsx#default`,
          }),
          ` | direct |
PrimaryButton | 1 | components-buttons-primarybutton--css-check | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/SecondaryButton/index.tsx#default`,
          }),
          ` | consumer
| default | 1 | components-inputs-datepicker-customdatepicker--collapsed | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Buttons/buttonClassName.ts#getButtonClassName`,
          }),
          ` |
nonvisual | getButtonClassName | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/ErrorBoundary/ErrorDisplay.tsx#default`,
          }),
          ` | consumer |
default | 1 | components-errorboundary--no-error | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/ErrorBoundary/index.tsx#ErrorBoundaryProps`,
          }),
          ` |
nonvisual | ErrorBoundaryProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/ErrorBoundary/index.tsx#default`,
          }),
          ` | direct | default |
1 | components-errorboundary--no-error | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Footer/accessibility.tsx#default`,
          }),
          ` | consumer | default
| 1 | components-footer--accessibility-modal-open | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Footer/index.tsx#default`,
          }),
          ` | direct | Footer | 1 |
components-footer--accessibility-modal-open | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Footer/privacy.tsx#default`,
          }),
          ` | consumer | default | 1 |
components-footer--accessibility-modal-open | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Footer/termsOfUse.tsx#default`,
          }),
          ` | consumer | default |
1 | components-footer--accessibility-modal-open | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Header/AuthenticatedNavbarItems.tsx#default`,
          }),
          ` |
consumer | default | 1 | components-header--authenticated | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Header/NavbarBrand.tsx#default`,
          }),
          ` | consumer | default |
1 | components-header--authenticated | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Header/NavbarEnvironment.tsx#default`,
          }),
          ` | consumer |
default | 1 | components-header--authenticated | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Header/NavbarMessage.tsx#default`,
          }),
          ` | consumer | default
| 1 | components-forms-formbanner--go-to-dashboard | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Header/UnauthenticatedNavbarItems.tsx#default`,
          }),
          ` |
consumer | default | 1 | components-header--authenticated | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Header/index.tsx#default`,
          }),
          ` | direct | Header | 1 |
components-header--authenticated | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/HeaderIntroText/index.tsx#HeaderIntroTextProps`,
          }),
          ` |
nonvisual | HeaderIntroTextProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/HeaderIntroText/index.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Home.tsx#default`,
          }),
          ` | direct | default | 1 |
components-home--public-landing | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Icons/ExternalLinkIcon.tsx#default`,
          }),
          ` | consumer |
default | 1 | components-intextlink--external | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/InTextLink/index.tsx#InTextLinkProps`,
          }),
          ` | nonvisual |
InTextLinkProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/InTextLink/index.tsx#default`,
          }),
          ` | direct | InTextLink |
1 | components-intextlink--external | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAddressLookup/RhfManualAddressInput.tsx#default`,
          }),
          `
| consumer | default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAddressLookup/constants.ts#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAddressLookup/index.tsx#default`,
          }),
          ` | consumer
| default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAddressLookup/types.ts#AddressLookupProps`,
          }),
          ` |
nonvisual | AddressLookupProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAddressLookup/types.ts#ManualAddressInputProps`,
          }),
          `
| nonvisual | ManualAddressInputProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAttachment/RhfAttachmentItem.tsx#default`,
          }),
          ` |
consumer | default | 1 |
components-inputs-attachment-rhfattachment--empty-uploader | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAttachment/index.tsx#default`,
          }),
          ` | direct |
default | 1 | components-inputs-attachment-rhfattachment--empty-uploader | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAttachment/types.ts#AttachmentProps`,
          }),
          ` |
nonvisual | AttachmentProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAttachment/types.ts#UploadProgress`,
          }),
          ` |
nonvisual | UploadProgress | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/AutoSuggestOption.tsx#default`,
          }),
          ` |
direct | AutoSuggestOption | 1 |
components-inputs-autosuggest-autosuggestoption--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/AutoSuggestOptions.tsx#default`,
          }),
          `
| nonvisual | default | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/RhfAutoSuggestContainer.tsx#default`,
          }),
          `
| consumer | default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/index.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts#AutoSuggestContainerProps`,
          }),
          `
| nonvisual | AutoSuggestContainerProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts#AutoSuggestOption`,
          }),
          ` |
nonvisual | AutoSuggestOption | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts#AutoSuggestOptionProps`,
          }),
          `
| nonvisual | AutoSuggestOptionProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts#AutoSuggestOptionsProps`,
          }),
          `
| nonvisual | AutoSuggestOptionsProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfAutoSuggest/types.ts#AutoSuggestProps`,
          }),
          ` |
nonvisual | AutoSuggestProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfCheckbox/index.tsx#default`,
          }),
          ` | direct |
default | 1 | components-inputs-rhfcheckbox--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfCheckbox/types.ts#RhfCheckboxProps`,
          }),
          ` |
nonvisual | RhfCheckboxProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfDatePicker/CustomDateInput.tsx#default`,
          }),
          ` |
direct | CustomDateInput | 1 |
components-inputs-datepicker-customdateinput--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfDatePicker/CustomDatePicker.tsx#default`,
          }),
          ` |
direct | CustomDatePicker | 1 |
components-inputs-datepicker-customdatepicker--collapsed | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfDatePicker/types.ts#CustomDatePickerProps`,
          }),
          ` |
nonvisual | CustomDatePickerProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfDatePicker/types.ts#CustomInputControlRef`,
          }),
          ` |
nonvisual | CustomInputControlRef | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfDatePicker/types.ts#CustomInputForwardRefProps`,
          }),
          `
| nonvisual | CustomInputForwardRefProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfDatePicker/types.ts#DatePickerProps`,
          }),
          ` |
nonvisual | DatePickerProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfNumberInput/index.tsx#default`,
          }),
          ` | direct |
default | 1 | components-inputs-rhfnumberinput--phone | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfNumberInput/phoneFormat.ts#getPhoneNumberFormat`,
          }),
          `
| nonvisual | getPhoneNumberFormat | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfNumberInput/types.ts#FormatInputValueFunction`,
          }),
          `
| nonvisual | FormatInputValueFunction | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfNumberInput/types.ts#INumericFormatProps`,
          }),
          ` |
nonvisual | INumericFormatProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfNumberInput/types.ts#NumberInputProps`,
          }),
          ` |
nonvisual | NumberInputProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfNumberInput/types.ts#NumericFormatFixed`,
          }),
          ` |
nonvisual | NumericFormatFixed | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfNumberInput/types.ts#PatternFormatFixed`,
          }),
          ` |
nonvisual | PatternFormatFixed | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfNumberInput/types.ts#RhfNumberInputProps`,
          }),
          ` |
nonvisual | RhfNumberInputProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfOrganisationNameLookup/suggestionUtils.ts#getFilteredSuggestions`,
          }),
          `
| nonvisual | getFilteredSuggestions | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfRadioButton/types.ts#RadioButtonProps`,
          }),
          ` |
nonvisual | RadioButtonProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfRadioButtonGroup/index.tsx#default`,
          }),
          ` | direct
| default | 1 | components-inputs-rhfradiobuttongroup--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts#RhfRadioButtonGroupProps`,
          }),
          `
| nonvisual | RhfRadioButtonGroupProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfRadioButtonGroup/types.ts#RhfRadioOption`,
          }),
          ` |
nonvisual | RhfRadioOption | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfSelectInput/index.tsx#default`,
          }),
          ` | direct |
default | 1 | components-inputs-rhfselectinput--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfSelectInput/types.ts#RhfSelectInputProps`,
          }),
          ` |
nonvisual | RhfSelectInputProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfSelectInput/types.ts#SelectInputOption`,
          }),
          ` |
nonvisual | SelectInputOption | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfSelectInput/types.ts#SelectInputProps`,
          }),
          ` |
nonvisual | SelectInputProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfTextAreaInput/index.tsx#default`,
          }),
          ` | direct |
default | 1 | components-inputs-rhftextareainput--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfTextAreaInput/types.ts#RhfTextAreaInputProps`,
          }),
          `
| nonvisual | RhfTextAreaInputProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfTextInput/index.tsx#default`,
          }),
          ` | direct |
default | 1 | components-inputs-rhftextinput--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfTextInput/types.ts#RhfTextInputProps`,
          }),
          ` |
nonvisual | RhfTextInputProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx#RhfTextReadOnlyProps`,
          }),
          `
| nonvisual | RhfTextReadOnlyProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/RhfTextReadOnly/index.tsx#default`,
          }),
          ` | direct |
Default | 1 | components-inputs-rhftextreadonly--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/useRhfFieldA11y.ts#RhfRules`,
          }),
          ` | nonvisual |
RhfRules | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Inputs/useRhfFieldA11y.ts#useRhfFieldA11y`,
          }),
          ` | nonvisual
| useRhfFieldA11y | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Layout/index.tsx#default`,
          }),
          ` | direct | Layout | 1 |
components-layout--portal-shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Pagination/index.tsx#default`,
          }),
          ` | direct | Pagination |
1 | components-pagination--first-page | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Pagination/types.ts#CustomPaginationProps`,
          }),
          ` | nonvisual
| CustomPaginationProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Pagination/useVisiblePageRange.tsx#default`,
          }),
          ` | consumer
| default | 1 | components-pagination--custom-style-variant | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/PaginationHeader/index.tsx#default`,
          }),
          ` | direct |
PaginationHeader | 1 | components-paginationheader--last-page | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Pill/QuoteStatusPill.tsx#StatusPillProps`,
          }),
          ` | nonvisual
| StatusPillProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Pill/QuoteStatusPill.tsx#default`,
          }),
          ` | direct | default |
1 | components-pill--dashboard-statuses | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Pill/StatusPill.tsx#StatusPillProps`,
          }),
          ` | nonvisual |
StatusPillProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Pill/StatusPill.tsx#default`,
          }),
          ` | direct | default | 1 |
components-pill--dashboard-statuses | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Progress/ProgressBar.tsx#default`,
          }),
          ` | direct |
ProgressBar | 1 | components-progress-progressbar--in-progress | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Progress/ProgressFileList.tsx#default`,
          }),
          ` | direct |
ProgressFileList | 1 |
components-progress-progressfilelist--cancel-invokes-callback | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/RequestList/instrumentItem.tsx#default`,
          }),
          ` | direct |
InstrumentItem | 1 | dashboard-instrumentitem--details-tab | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/RequestList/noRequests.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-dashboard-dashboardtypeapproval--shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/RequestList/paRequestItem.tsx#default`,
          }),
          ` | direct |
PaRequestItem | 1 | components-requestlist-parequestitem--draft-application | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/RequestList/requestItem.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-dashboard--empty-state | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/RouteLeavingGuard/index.tsx#default`,
          }),
          ` | direct |
RouteLeavingGuard | 1 | components-routeleavingguard--proceed-after-confirm | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/RouteLeavingGuard/types.ts#RouteLeavingGuardProps`,
          }),
          ` |
nonvisual | RouteLeavingGuardProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenu.tsx#default`,
          }),
          ` |
direct | PaFilterMenu | 1 |
components-searchfilter-typeapproval-pafiltermenu--opened | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts#PaFilterMenuProps`,
          }),
          `
| nonvisual | PaFilterMenuProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/TypeApproval/paSearchFilter.tsx#default`,
          }),
          `
| direct | default | 1 |
components-searchfilter-typeapproval-pasearchfilter--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/filterMenu.tsx#default`,
          }),
          ` | direct |
FilterMenu | 1 | components-searchfilter-filtermenu--opened | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/index.tsx#default`,
          }),
          ` | direct |
SearchFilter | 1 | components-searchfilter--dashboard-filters | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/searchBox.tsx#default`,
          }),
          ` | direct |
SearchBox | 1 | components-searchfilter-searchbox--empty | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/searchBoxProps.ts#SearchBoxProps`,
          }),
          ` |
nonvisual | SearchBoxProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/types.ts#DashboardTab`,
          }),
          ` | nonvisual |
DashboardTab | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/types.ts#FilterMenuProps`,
          }),
          ` | nonvisual |
FilterMenuProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/types.ts#Filters`,
          }),
          ` | nonvisual | Filters |
0 | none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/types.ts#InitialFilters`,
          }),
          ` |
nonvisual | InitialFilters | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/types.ts#PaSearchFilterProps`,
          }),
          ` | nonvisual
| PaSearchFilterProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/types.ts#SearchFilterProps`,
          }),
          ` | nonvisual |
SearchFilterProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SearchFilter/types.ts#UserProfile`,
          }),
          ` | nonvisual |
UserProfile | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SlateEditor/SlateEditor.tsx#CustomElement`,
          }),
          ` | nonvisual
| CustomElement | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SlateEditor/SlateEditor.tsx#default`,
          }),
          ` | direct |
SlateEditor | 1 | components-slateeditor--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SlateEditor/SlateEditor.tsx#isBreakTag`,
          }),
          ` | nonvisual |
isBreakTag | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SlateEditor/SlateEditor.tsx#isEmptyParagraphContent`,
          }),
          ` |
nonvisual | isEmptyParagraphContent | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SlateEditor/SlateEditor.tsx#serializeToHtml`,
          }),
          ` | direct
| serializeToHtml | 1 | components-slateeditor--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SteppedNavigation/index.tsx#default`,
          }),
          ` | direct |
SteppedNavigation | 1 | components-steppednavigation--current-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SteppedNavigation/types.ts#SteppedNavigationProps`,
          }),
          ` |
nonvisual | SteppedNavigationProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SteppedNavigation/types.ts#SteppedNavigationStep`,
          }),
          ` |
nonvisual | SteppedNavigationStep | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SummaryDisplay/index.tsx#default`,
          }),
          ` | direct |
SummaryDisplay | 1 | components-summarydisplay--custom-body | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SummaryDisplay/types.ts#SummaryDisplayProps`,
          }),
          ` |
nonvisual | SummaryDisplayProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/SummaryDisplay/types.ts#SummaryFormatInputValueFunction`,
          }),
          `
| nonvisual | SummaryFormatInputValueFunction | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ContactLink.tsx#default`,
          }),
          ` | consumer |
default | 1 | components-errorboundary--no-error | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ViewMeasurementReport.tsx#ViewMeasurementReportProps`,
          }),
          `
| nonvisual | ViewMeasurementReportProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ViewMeasurementReport.tsx#default`,
          }),
          ` | direct
| default | 1 | components-utilities-viewmeasurementreport--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ViewPdfButton.tsx#ViewPdfButtonProps`,
          }),
          ` |
nonvisual | ViewPdfButtonProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ViewPdfButton.tsx#default`,
          }),
          ` | consumer |
default | 1 | components-utilities-viewmeasurementreport--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ViewPdfQuote.tsx#ViewPdfQuoteProps`,
          }),
          ` |
nonvisual | ViewPdfQuoteProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ViewPdfQuote.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx#ViewPdfQuoteTermsProps`,
          }),
          `
| nonvisual | ViewPdfQuoteTermsProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/ViewPdfQuoteTerms.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/backToTopButton.tsx#default`,
          }),
          ` | consumer |
default | 1 | components-layout--portal-shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/contactDetails.tsx#ContactDetailsProps`,
          }),
          ` |
nonvisual | ContactDetailsProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/contactDetails.tsx#default`,
          }),
          ` | consumer |
default | 1 | dashboard-instrumentitem--details-tab | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/deliveryInstructions.tsx#default`,
          }),
          ` | consumer
| default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/findElementInTreeById.ts#default`,
          }),
          ` |
nonvisual | default | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/hashLink.tsx#default`,
          }),
          ` | consumer | default |
1 | components-forms-errorsummary--conflict-error | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/mailingLabel.tsx#MailingLabelProps`,
          }),
          ` |
nonvisual | MailingLabelProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/mailingLabel.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/routeAccessibleNavigation.tsx#default`,
          }),
          ` |
direct | RouteAccessibleNavigation | 1 |
components-utilities-routeaccessiblenavigation--live-region | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/routeChangeScrollTop.tsx#default`,
          }),
          ` | consumer
| default | 1 | components-layout--portal-shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/skipLinks.tsx#default`,
          }),
          ` | consumer | default
| 1 | components-forms-formbanner--go-to-dashboard | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/useBodyClass.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/useDebounce.ts#default`,
          }),
          ` | nonvisual |
default | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Utilities/useHtmlTitle.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-dashboard-dashboardtypeapproval--shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/Welcome/index.tsx#default`,
          }),
          ` | direct | Welcome | 1 |
components-welcome--default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/CommonForms/RhfContactDetails/index.tsx#default`,
          }),
          `
| consumer | default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/Details/index.tsx#default`,
          }),
          ` | consumer | default
| 1 | forms-inputs--checkbox-default | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/Details/types.ts#DetailsProps`,
          }),
          ` | nonvisual |
DetailsProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/ErrorSummary/index.tsx#default`,
          }),
          ` | direct |
default | 1 | components-forms-errorsummary--conflict-error | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/ErrorSummary/rhfErrors.ts#flattenRhfErrors`,
          }),
          ` |
nonvisual | flattenRhfErrors | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/ErrorSummary/types.ts#ErrorSummaryProps`,
          }),
          ` |
nonvisual | ErrorSummaryProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/FormBanner/index.tsx#default`,
          }),
          ` | direct | default
| 1 | components-forms-formbanner--go-to-dashboard | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/FormBanner/types.ts#FormBannerProps`,
          }),
          ` | nonvisual
| FormBannerProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/FormBannerSlot/index.tsx#default`,
          }),
          ` | consumer |
default | 1 | forms-wizardform--step-1-contact-details | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/IntentButton/index.tsx#IntentButtonChildren`,
          }),
          ` |
nonvisual | IntentButtonChildren | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/IntentButton/index.tsx#default`,
          }),
          ` | consumer |
default | 1 | components-forms-formbanner--go-to-dashboard | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfForm/index.tsx#RhfFormApi`,
          }),
          ` | nonvisual |
RhfFormApi | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfForm/index.tsx#RhfFormProps`,
          }),
          ` | nonvisual |
RhfFormProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfForm/index.tsx#default`,
          }),
          ` | consumer | default
| 1 | components-forms-errorsummary--conflict-error | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfForm/index.tsx#useIsRhfShell`,
          }),
          ` | nonvisual |
useIsRhfShell | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfForm/index.tsx#useRhfFormApi`,
          }),
          ` | nonvisual |
useRhfFormApi | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfForm/wizardYupResolver.ts#SubmitMode`,
          }),
          ` |
nonvisual | SubmitMode | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfForm/wizardYupResolver.ts#createWizardYupResolver`,
          }),
          `
| nonvisual | createWizardYupResolver | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfHidableField/index.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-acceptquote--delivery-and-return-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/RhfHidableField/types.ts#HidableFieldProps`,
          }),
          ` |
nonvisual | HidableFieldProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/SaveAndExitButton/index.tsx#default`,
          }),
          ` | consumer
| default | 3 | components-forms-formbanner--save-and-exit,
forms-wizardform--save-and-exit-waits-for-save,
forms-wizardform--save-and-exit-failure-stays-on-step | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/SubmitFormButton/index.tsx#default`,
          }),
          ` | consumer |
default | 4 | components-forms-submitformbutton--valid-submit,
components-forms-submitformbutton--invalid-submit,
forms-wizardform--invalid-step-blocks-submit,
forms-wizardform--step-2-with-previous-completed | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/UnsavedFormPrompt/RhfUnsavedFormPrompt.tsx#default`,
          }),
          `
| direct | default | 4 | forms-unsavedformprompt--rhf-clean-navigates,
forms-unsavedformprompt--rhf-dirty-blocked,
forms-unsavedformprompt--rhf-cancel-retains-value,
forms-unsavedformprompt--rhf-confirm-proceeds | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx#UnsavedChangesPromptProps`,
          }),
          `
| nonvisual | UnsavedChangesPromptProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/UnsavedFormPrompt/UnsavedChangesPrompt.tsx#default`,
          }),
          `
| direct | default | 4 | forms-unsavedformprompt--rhf-clean-navigates,
forms-unsavedformprompt--rhf-dirty-blocked,
forms-unsavedformprompt--rhf-cancel-retains-value,
forms-unsavedformprompt--rhf-confirm-proceeds | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/PreviousStepButton.tsx#default`,
          }),
          ` |
consumer | default | 1 | forms-wizardform--step-1-contact-details | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/WizardStep.tsx#default`,
          }),
          ` | direct |
default | 1 | forms-wizardform--step-1-contact-details | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/errorState.ts#resolveErrorState`,
          }),
          ` |
nonvisual | resolveErrorState | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#ErrorType`,
          }),
          ` | nonvisual |
ErrorType | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#NextStepButtonProps`,
          }),
          ` |
nonvisual | NextStepButtonProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#PreviousStepButtonProps`,
          }),
          ` |
nonvisual | PreviousStepButtonProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#SubmitFormResult`,
          }),
          ` |
nonvisual | SubmitFormResult | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#WizardFormProps`,
          }),
          ` | nonvisual
| WizardFormProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#WizardFormStepValues`,
          }),
          ` |
nonvisual | WizardFormStepValues | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#WizardRoutedStepProps`,
          }),
          ` |
nonvisual | WizardRoutedStepProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#WizardStepError`,
          }),
          ` | nonvisual
| WizardStepError | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/types.ts#WizardStepProps`,
          }),
          ` | nonvisual
| WizardStepProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/useWizardStepController.ts#WizardStepController`,
          }),
          `
| nonvisual | WizardStepController | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/useWizardStepController.ts#WizardStepView`,
          }),
          `
| nonvisual | WizardStepView | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/WizardForm/useWizardStepController.ts#useWizardStepController`,
          }),
          `
| nonvisual | useWizardStepController | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/formPath.ts#getIn`,
          }),
          ` | nonvisual | getIn | 0 |
none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/formPath.ts#isObject`,
          }),
          ` | nonvisual |
isObject | 0 | none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/formPath.ts#setIn`,
          }),
          ` |
nonvisual | setIn | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/saveAwareYupResolver.ts#createSaveAwareYupResolver`,
          }),
          `
| nonvisual | createSaveAwareYupResolver | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/types.ts#DiscardProps`,
          }),
          ` | nonvisual |
DiscardProps | 0 | none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/types.ts#FormErrors`,
          }),
          `
| nonvisual | FormErrors | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/types.ts#FormValues`,
          }),
          ` | nonvisual | FormValues |
0 | none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/types.ts#HideRule`,
          }),
          ` | nonvisual |
HideRule | 0 | none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/types.ts#Hideable`,
          }),
          ` |
nonvisual | Hideable | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/types.ts#ModalProps`,
          }),
          ` | nonvisual | ModalProps |
0 | none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/types.ts#Validation`,
          }),
          ` | nonvisual |
Validation | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/types.ts#ValidationSchema`,
          }),
          ` | nonvisual |
ValidationSchema | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/utils.ts#isFieldPathHidden`,
          }),
          ` | nonvisual |
isFieldPathHidden | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/utils.ts#isHidden`,
          }),
          ` | nonvisual | isHidden | 0 |
none | | `,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/utils.ts#normalizeSubmitValues`,
          }),
          ` |
nonvisual | normalizeSubmitValues | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/utils.ts#removeHidden`,
          }),
          ` | nonvisual |
removeHidden | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/forms/utils.ts#validateForm`,
          }),
          ` | nonvisual |
validateForm | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/get-started/get-started.tsx#default`,
          }),
          ` | consumer |
default | 1 | components-home--public-landing | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/BranchSelectorModal/enums.ts#BranchSelectionModalMode`,
          }),
          `
| nonvisual | BranchSelectionModalMode | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/BranchSelectorModal/index.tsx#default`,
          }),
          ` | direct
| Modals | 3 | modals--branch-selector-save-selection,
modals--branch-selector-save-selection,
modals--branch-selector-cancel-discards-selection | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ConfirmationModal/index.tsx#ConfirmationModalProps`,
          }),
          `
| nonvisual | ConfirmationModalProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ConfirmationModal/index.tsx#default`,
          }),
          ` | direct |
Modals | 2 | modals--confirmation-closed, modals--confirmation-closed | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ContentModal/index.tsx#ContentModalProps`,
          }),
          ` |
nonvisual | ContentModalProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ContentModal/index.tsx#default`,
          }),
          ` | direct |
ContentModal | 1 | components-modals-contentmodal--open-with-content | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ModalContext.tsx#ModalDispatch`,
          }),
          ` | nonvisual |
ModalDispatch | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ModalContext.tsx#ModalDispatchCtx`,
          }),
          ` | consumer |
ModalDispatchCtx | 1 | components-actions--icon-button | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ModalContext.tsx#ModalState`,
          }),
          ` | nonvisual |
ModalState | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ModalContext.tsx#ModalStateCtx`,
          }),
          ` | consumer |
ModalStateCtx | 1 | components-actions--icon-button | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ModalContext.tsx#useModalDispatch`,
          }),
          ` | consumer |
useModalDispatch | 1 | components-actions--icon-button | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/ModalContext.tsx#useModalState`,
          }),
          ` | consumer |
useModalState | 1 | components-actions--icon-button | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/RFQDeleteModal/index.tsx#default`,
          }),
          ` | direct |
Modals | 3 | modals--rfq-delete-confirmed, modals--rfq-delete-confirmed,
modals--rfq-delete-cancel-restores-focus | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/modals/TermsAndCondition/index.tsx#default`,
          }),
          ` | consumer
| default | 3 | routes-preconditions--terms-of-use-agree,
routes-preconditions--terms-of-use-agree,
routes-preconditions--terms-of-use-save-fails | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/tiles/StandardPathway/DigitalIdentityFooter.tsx#default`,
          }),
          `
| consumer | default | 1 | routes-dashboard-dashboardtypeapproval--shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/tiles/StandardPathway/StandardFooter.tsx#default`,
          }),
          ` |
consumer | default | 1 | routes-dashboard-dashboardtypeapproval--shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/tiles/StandardPathway/index.tsx#default`,
          }),
          ` | consumer |
default | 1 | routes-dashboard-dashboardtypeapproval--shell | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/tiles/StandardPathway/types.ts#StandardBasePathwayProps`,
          }),
          `
| nonvisual | StandardBasePathwayProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/tiles/StandardPathway/types.ts#StandardExternalPathwayProps`,
          }),
          `
| nonvisual | StandardExternalPathwayProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/tiles/StandardPathway/types.ts#StandardInternalPathwayProps`,
          }),
          `
| nonvisual | StandardInternalPathwayProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/tiles/StandardPathway/types.ts#StandardPathwayFooterProps`,
          }),
          `
| nonvisual | StandardPathwayFooterProps | 0 | none | |
`,
          (0, c.jsx)(t.code, {
            children: `ClientApp/src/components/tiles/StandardPathway/types.ts#StandardPathwayProps`,
          }),
          ` |
nonvisual | StandardPathwayProps | 0 | none |`,
        ],
      }),
      `
`,
    ],
  });
}
function s(e = {}) {
  let { wrapper: t } = { ...i(), ...e.components };
  return t ? (0, c.jsx)(t, { ...e, children: (0, c.jsx)(o, { ...e }) }) : o(e);
}
var c;
function l() {
  return (l = e(() => {
    ((c = t()), a(), n());
  }))();
}
l();
export { s as default };
