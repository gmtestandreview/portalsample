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
      (0, c.jsx)(r, { title: `Migration/Validation` }),
      `
`,
      (0, c.jsx)(t.h1, { id: `validation`, children: `Validation` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: (0, c.jsx)(t.strong, {
          children: `Schema inventory and Yup extension contract for forms and wizards.`,
        }),
      }),
      `
`,
      (0, c.jsx)(t.h2, {
        id: `validation-files`,
        children: `Validation Files`,
      }),
      `
`,
      (0, c.jsxs)(t.table, {
        children: [
          (0, c.jsx)(t.thead, {
            children: (0, c.jsxs)(t.tr, {
              children: [
                (0, c.jsx)(t.th, { children: `File` }),
                (0, c.jsx)(t.th, { children: `Responsibility` }),
              ],
            }),
          }),
          (0, c.jsxs)(t.tbody, {
            children: [
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, { children: `common.ts` }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Shared nullable, required, enum, URL, and helper schemas`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `addressValidation.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Address object rules with manual-entry branching`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `contactValidation.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Contact title, name, role, email, phone, and mobile rules`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `yupExtensions/index.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Required side-effect import entry point`,
                  }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `yupExtensions/stringExtensions.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Custom string validators used across routes`,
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
        id: `route-level-schema-entry-points`,
        children: `Route-Level Schema Entry Points`,
      }),
      `
`,
      (0, c.jsxs)(t.table, {
        children: [
          (0, c.jsx)(t.thead, {
            children: (0, c.jsxs)(t.tr, {
              children: [
                (0, c.jsx)(t.th, { children: `File` }),
                (0, c.jsx)(t.th, { children: `Notes` }),
              ],
            }),
          }),
          (0, c.jsxs)(t.tbody, {
            children: [
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `routes/account/validation.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, { children: `Account create flow` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `routes/account/update/validation.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, { children: `Organisation update flow` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `routes/account/addBranch/validation.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, { children: `Branch creation flow` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `routes/contact/validation.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, { children: `Contact flow` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `routes/requestForQuote/validation.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, { children: `RFQ wizard flow` }),
                ],
              }),
              (0, c.jsxs)(t.tr, {
                children: [
                  (0, c.jsx)(t.td, {
                    children: (0, c.jsx)(t.code, {
                      children: `routes/acceptQuote/validation.ts`,
                    }),
                  }),
                  (0, c.jsx)(t.td, {
                    children: `Quote acceptance wizard flow`,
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
        id: `custom-yup-methods`,
        children: `Custom Yup Methods`,
      }),
      `
`,
      (0, c.jsxs)(t.p, {
        children: [
          `The migration must preserve these custom methods from `,
          (0, c.jsx)(t.code, { children: `stringExtensions.ts` }),
          `:`,
        ],
      }),
      `
`,
      (0, c.jsxs)(t.ul, {
        children: [
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `fixedDigits` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `numbersOnly` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `minValue` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `maxValue` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `decimalNumbersOnly` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `postcode` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `addressFormat` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `phone` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `email` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `consPunc` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `atLeastOneChar` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `requiredWithTrim` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `noConsecutiveChars` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `allowedFormat` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `nameAllowedFormat` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `businessName` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `minEntered` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `numberWithinRange` }),
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: (0, c.jsx)(t.code, { children: `maxLength` }),
          }),
          `
`,
        ],
      }),
      `
`,
      (0, c.jsx)(t.h2, { id: `critical-rule`, children: `Critical Rule` }),
      `
`,
      (0, c.jsx)(t.p, {
        children: `Any schema file that uses custom Yup methods must import the side-effect entry:`,
      }),
      `
`,
      (0, c.jsx)(t.pre, {
        children: (0, c.jsx)(t.code, {
          className: `language-ts`,
          children: `import '../../validationSchemas/yupExtensions';
`,
        }),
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
          (0, c.jsx)(t.li, {
            children: `Validation behaviour is part of the functional contract, not just form polish.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Custom methods are heavily reused and should be ported before route form
rewrites.`,
          }),
          `
`,
          (0, c.jsx)(t.li, {
            children: `Schema migration should be tested against Storybook form surfaces and
route-level wizard scenarios, not only unit tests.`,
          }),
          `
`,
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
