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
    ol: `ol`,
    p: `p`,
    pre: `pre`,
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
      (0, c.jsx)(r, { title: `Migration/Overview` }),
      `
`,
      (0, c.jsx)(t.h1, { id: `overview`, children: `Overview` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: (0, c.jsx)(t.strong, {
          children: `Research, plan, implementation and validation baseline for Storybook-driven
migration work.`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `This Storybook section documents the full migration surface that exists in the
portal snapshot today. It is intended to be the reference point before any UI,
routing, auth, validation, or design-system migration starts.`,
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `scope`, children: `Scope` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `The Storybook migration baseline covers these artifact classes:`,
      }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsx)(t.li, { children: `Routes and route wrappers` }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Reusable components and component families`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Authentication providers, guards, and account context contracts`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Validation schemas and custom Yup extensions`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Assets and media, including SVGs, fonts, and the MSW worker`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `approach`, children: `Approach` }),
      `
`,
      (0, c.jsx)(t.p, { children: `The work is organised in five passes:` }),
      `
`,
      (0, c.jsxs)(t.ol, {
        children: [
          `
`,
          (0, c.jsx)(t.li, {
            children: `Research the live filesystem and route tree.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Plan the migration surface in Storybook-friendly categories.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Create Storybook documentation pages for each functional artifact class.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Add regression tests that compare Storybook docs against the real source
tree.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Validate with unit tests, type-checking, and a full Storybook build.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `storybook-deliverables`,
        children: `Storybook Deliverables`,
      }),
      `
`,
      (0, c.jsxs)(t.table, {
        children: [
          (0, c.jsx)(t.thead, {
            children: (0, c.jsxs)(t.tr, {
              children: [
                (0, c.jsx)(t.th, { children: `Page` }),
                (0, c.jsx)(t.th, { children: `Purpose` }),
              ],
            }),
          }),
          (0, c.jsxs)(t.tbody, {
            children: [
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `Migration/Overview`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Program-level readiness checklist and validation criteria`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `Migration/Coverage Matrix`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `What exists in code, what exists in Storybook today, and what still blocks Storybook completeness`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `Migration/Routes`,
                    }),
                  }),
                  (0, c.jsxs)(t.td, {
                    children: [
                      `Exact 41-path application route inventory from `,
                      (0, c.jsx)(t.code, { children: `ClientApp/src/App.tsx` }),
                    ],
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `Migration/Components`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Component-family taxonomy and existing interactive coverage`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `Migration/Authentication`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `MSAL, auth guard, account context, and provider stack`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `Migration/Validation`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Schema files, Yup extension methods, and migration notes`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `Migration/Assets and Media`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `SVG, font, stylesheet, and worker inventory`,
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
        id: `acceptance-criteria`,
        children: `Acceptance Criteria`,
      }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Every route path in `,
              (0, c.jsx)(t.code, { children: `ClientApp/src/App.tsx` }),
              ` is represented in Storybook
documentation.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `A coverage matrix exists that distinguishes interactive coverage, docs-only
coverage, and missing coverage.`,
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Every top-level component family under `,
              (0, c.jsx)(t.code, { children: `ClientApp/src/components` }),
              ` is
represented.`,
            ],
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Authentication files under `,
              (0, c.jsx)(t.code, { children: `ClientApp/src/authentication` }),
              ` are represented.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Validation schemas and custom Yup methods are represented.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Brand assets, fonts, CSS media surfaces, and the MSW worker are represented.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Drift is prevented by a unit test that checks Storybook docs against the real
files.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `current-implementation-status`,
        children: `Current Implementation Status`,
      }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsx)(t.li, {
            children: `Shared Storybook harnessing now exists for router, auth/MSAL, account context,
modal context, and React Hook Form-backed route steps.`,
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Shared UI coverage now includes both the high-priority migration families and
the optional breadth pass, including `,
              (0, c.jsx)(t.code, { children: `Header` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Footer` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Layout` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Inputs` }),
              `,
`,
              (0, c.jsx)(t.code, { children: `SearchFilter` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Pagination` }),
              `, `,
              (0, c.jsx)(t.code, { children: `PaginationHeader` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Pill` }),
              `, `,
              (0, c.jsx)(t.code, { children: `SteppedNavigation` }),
              `,
`,
              (0, c.jsx)(t.code, { children: `SummaryDisplay` }),
              `, `,
              (0, c.jsx)(t.code, { children: `tiles` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Welcome` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Actions` }),
              `, `,
              (0, c.jsx)(t.code, { children: `BlockUISpinner` }),
              `, visible
`,
              (0, c.jsx)(t.code, { children: `Utilities` }),
              `, `,
              (0, c.jsx)(t.code, { children: `Buttons` }),
              `, and `,
              (0, c.jsx)(t.code, { children: `Icons` }),
              `.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Major route families now have route stories for dashboard, home/get-started,
help, auth entry/exit, account, contact, request-for-quote, accept-quote,
quotation, measurement-report, success, and error flows.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Pattern/type approval now has isolated stories for the dashboard shell,
pre-application screen, four wizard steps, instrument information panel, and
application details/documents/messages management tabs. Its six registered
paths remain reviewed app-BDD exclusions until deterministic authenticated
backend fixtures exist.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `The current source contains 87 story files. The latest static Storybook index
contains 315 entries: 218 stories and 97 docs entries across 97 titles.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `The narrowed family-level baseline is useful retained evidence, but the
recursive source manifest, reviewed state claims, current MCP receipts, and
serial closure gate are still open.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `validation`, children: `Validation` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Use these repository checks after changing the migration docs or Storybook
setup:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-bash`,
          children: `npm run type-check
npm run test:unit -- tests/unit/storybook/coverageDrift.test.ts tests/unit/e2e/routeCoverage.test.ts
npm run test:storybook
npm run build-storybook
`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `limits`, children: `Limits` }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsx)(t.li, {
            children: `This baseline now includes shared route harnessing and retained route/state
examples; it is not a closure or 100% behavioral-coverage claim.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `API-heavy flows still benefit from broader MSW state coverage for success,
empty, validation, and service-error permutations.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Pattern/type approval Storybook stories are isolated-render evidence, not a
substitute for browser workflow coverage.`,
          }),
          `
`,
          (0, c.jsxs)(t.li, {
            children: [
              `Storybook readiness does not clear the repository-wide unit-coverage gate. The
2026-06-28 coverage run fails the configured 100% thresholds and is tracked as
Priority 1 `,
              (0, c.jsx)(t.code, { children: `COVERAGE-GATE-001` }),
              `.`,
            ],
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Redirect-driven MSAL entry/exit remains best represented through harness and
documentation rather than full browser-auth simulation in this offline
snapshot.`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `storybook-11-preparation`,
        children: `Storybook 11 preparation`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The project remains on Storybook 10.6.9. Do not upgrade until compatibility has
been checked for every configured addon and plugin: `,
          (0, c.jsx)(t.code, { children: `@storybook/addon-a11y` }),
          `,
`,
          (0, c.jsx)(t.code, { children: `@storybook/addon-links` }),
          `, `,
          (0, c.jsx)(t.code, { children: `@storybook/addon-vitest` }),
          `, `,
          (0, c.jsx)(t.code, { children: `@chromatic-com/storybook` }),
          `,
`,
          (0, c.jsx)(t.code, { children: `@storybook/addon-docs` }),
          `, `,
          (0, c.jsx)(t.code, { children: `@storybook/addon-mcp` }),
          `,
`,
          (0, c.jsx)(t.code, {
            children: `storybook-addon-remix-react-router`,
          }),
          `, `,
          (0, c.jsx)(t.code, { children: `storybook-addon-code-editor` }),
          `, and
`,
          (0, c.jsx)(t.code, { children: `storybook-addon-oversight` }),
          `. No dependency versions are changed as part of this
preparation.`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The current `,
          (0, c.jsx)(t.code, { children: `.storybook/main.ts` }),
          ` explicitly selects
`,
          (0, c.jsx)(t.code, { children: `react-docgen-typescript` }),
          ` and its extraction options. Storybook 11 moves React
docgen to server-side extraction by default and deprecates the current parser
configuration. The recorded parser comparison in
`,
          (0, c.jsx)(t.code, {
            children: `docs/storybook/storybook-refactor-baseline.md`,
          }),
          ` found that the default parser
produced props for 65 components while the TypeScript parser produced none
before project includes were configured. The current config has explicit include
patterns but still reports files outside its active TypeScript project. Before
migrating, compare current Storybook 10 output with Storybook 11 server metadata
for representative component docs and stories, then remove parser-specific
options only when the documented props remain accurate.`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The current Vite docgen run also reports skipped project files:
`,
          (0, c.jsx)(t.code, { children: `AutoSuggestOptions.tsx` }),
          `, `,
          (0, c.jsx)(t.code, { children: `AutoSuggestOption.tsx` }),
          `, `,
          (0, c.jsx)(t.code, { children: `NoDeliveryInfoPanel.tsx` }),
          `,
`,
          (0, c.jsx)(t.code, { children: `AcceptQuoteStepInfo.tsx` }),
          `, `,
          (0, c.jsx)(t.code, { children: `RequestDetailRow.tsx` }),
          `,
`,
          (0, c.jsx)(t.code, { children: `RhfChoiceGroupLayout/index.tsx` }),
          `, and `,
          (0, c.jsx)(t.code, { children: `renderRhfFieldLayout.tsx` }),
          `. Capture these
warnings as a before/after check during the future docgen migration; the root
TypeScript project already includes `,
          (0, c.jsx)(t.code, { children: `ClientApp/src/**/*.tsx` }),
          `. Identify which
TypeScript project the docgen plugin treats as active before changing project
includes.`,
        ],
      }),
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
