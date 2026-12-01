'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import {
  _ as n,
  b as r,
  g as i,
  h as a,
  m as o,
  n as s,
  o as c,
  v as l,
} from './blocks-L7k6zN4Q.js';
import { i as u, r as d } from './react-B9xLkbvg.js';
import { n as f, t as p } from './Alert.stories-CMn_S19w.js';
function m(e) {
  let t = {
    a: `a`,
    br: `br`,
    code: `code`,
    h2: `h2`,
    h3: `h3`,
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
    ...u(),
    ...e.components,
  };
  return (0, g.jsxs)(g.Fragment, {
    children: [
      (0, g.jsx)(o, { of: p }),
      `
`,
      (0, g.jsx)(l, {}),
      `
`,
      (0, g.jsx)(n, {
        children: `Displays contextual messages with multiple severity levels`,
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `alert-components`,
        children: `Alert Components`,
      }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `The Alert component system provides visual feedback and important information to
users through four distinct variants: Success, Info, Warning, and Error. Each
variant uses appropriate colors, icons, and ARIA announcements for
accessibility.`,
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `use-cases`, children: `Use Cases` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Success alerts` }),
              ` — Confirmation of completed actions`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Info alerts` }),
              ` — General information and tips`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Warning alerts` }),
              ` — Cautionary messages requiring attention`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Error alerts` }),
              ` — Critical errors blocking user action`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `accessibility-features`,
        children: `Accessibility Features`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `ARIA Live Regions` }),
              ` — Automatically announce alerts to screen readers`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Semantic HTML` }),
              ` — Proper heading and paragraph structure`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Color + Icons` }),
              ` — Not reliant on color alone to convey meaning`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Dismissible Options` }),
              ` — Close button with proper focus management`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(a, {}),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `all-alert-variants`,
        children: `All Alert Variants`,
      }),
      `
`,
      (0, g.jsx)(i, {}),
      `
`,
      (0, g.jsx)(t.h2, { id: `props`, children: `Props` }),
      `
`,
      (0, g.jsx)(c, {}),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `static-api-reference`,
        children: `Static API Reference`,
      }),
      `
`,
      (0, g.jsx)(s, { of: p }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `implementation-examples`,
        children: `Implementation Examples`,
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `basic-success-alert`,
        children: `Basic Success Alert`,
      }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import { AlertSuccess } from '@/components/Alert';

export function SuccessExample() {
  return (
    <AlertSuccess>Your changes have been saved successfully!</AlertSuccess>
  );
}
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `info-alert`, children: `Info Alert` }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import { AlertInfo } from '@/components/Alert';

export function InfoExample() {
  return (
    <AlertInfo>
      Please note: The system will be under maintenance on Sunday.
    </AlertInfo>
  );
}
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `warning-alert`, children: `Warning Alert` }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import { AlertWarning } from '@/components/Alert';

export function WarningExample() {
  return (
    <AlertWarning>
      <strong>Notice:</strong> Your session will expire in 5 minutes due to
      inactivity. Please save your work to avoid losing data.
    </AlertWarning>
  );
}
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `dismissible-error-alert`,
        children: `Dismissible Error Alert`,
      }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import { AlertError } from '@/components/Alert';
import { useState } from 'react';

export function DismissibleErrorExample() {
  const [show, setShow] = useState(true);

  if (!show) return null;

  return (
    <AlertError canClose onClose={() => setShow(false)}>
      An error occurred while processing your request. Please try again.
    </AlertError>
  );
}
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `component-variants`,
        children: `Component Variants`,
      }),
      `
`,
      (0, g.jsxs)(t.table, {
        children: [
          (0, g.jsx)(t.thead, {
            children: (0, g.jsxs)(t.tr, {
              children: [
                (0, g.jsx)(t.th, { children: `Type` }),
                (0, g.jsx)(t.th, { children: `ARIA live behaviour` }),
                (0, g.jsx)(t.th, { children: `Use for` }),
              ],
            }),
          }),
          (0, g.jsxs)(t.tbody, {
            children: [
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, { children: `Success` }),
                  (0, g.jsx)(t.td, { children: `Polite` }),
                  (0, g.jsx)(t.td, { children: `Successful actions` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, { children: `Info` }),
                  (0, g.jsx)(t.td, { children: `Polite status messaging` }),
                  (0, g.jsx)(t.td, { children: `Information messages` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, { children: `Warning` }),
                  (0, g.jsx)(t.td, { children: `Polite alert messaging` }),
                  (0, g.jsx)(t.td, { children: `Cautions and tips` }),
                ],
              }),
              (0, g.jsxs)(t.tr, {
                children: [
                  (0, g.jsx)(t.td, { children: `Error` }),
                  (0, g.jsx)(t.td, { children: `Assertive alert messaging` }),
                  (0, g.jsx)(t.td, { children: `Errors and failures` }),
                ],
              }),
            ],
          }),
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `dismissible-alerts`,
        children: `Dismissible Alerts`,
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `All alert variants support a dismissible mode by setting `,
          (0, g.jsx)(t.code, { children: `canClose` }),
          ` and
providing the `,
          (0, g.jsx)(t.code, { children: `onClose` }),
          ` callback:`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `<AlertSuccess canClose onClose={handleClose}>
  Success message with close button
</AlertSuccess>
`,
        }),
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          (0, g.jsx)(t.code, { children: `canClose` }),
          ` controls whether the close button appears. `,
          (0, g.jsx)(t.code, { children: `onClose` }),
          ` receives the
dismiss action when the close button is used.`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `aria-announcements`,
        children: `ARIA Announcements`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Success/Info/Warning` }),
              ` use `,
              (0, g.jsx)(t.code, { children: `aria-live="polite"` }),
              ` for non-urgent announcements`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Error` }),
              ` uses `,
              (0, g.jsx)(t.code, { children: `aria-live="assertive"` }),
              ` for immediate, urgent announcements`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              `All alerts include proper `,
              (0, g.jsx)(t.code, { children: `role="alert"` }),
              ` attributes`,
            ],
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Automatically announced to screen readers when content changes`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `styling-with-nmi-design-system`,
        children: `Styling with NMI Design System`,
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `Each alert variant uses Bootstrap alert variants and the NMI theme tokens from
`,
          (0, g.jsx)(t.code, {
            children: `ClientApp/src/styles/_variables.scss`,
          }),
          ` and `,
          (0, g.jsx)(t.code, { children: `ClientApp/src/styles/_alert.scss` }),
          `.
Keep colour values in SCSS and the Style Guide swatches rather than copying hex
values into component MDX.`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `best-practices`, children: `Best Practices` }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `✅ Use appropriate severity level for the message`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Keep messages concise and actionable`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Use multiple lines for complex information`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Provide a close button for longer-lived alerts`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Test with screen readers to verify announcements`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Use in forms to show validation results`,
        ],
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `❌ Don't rely solely on color to convey meaning`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't include too much text (keep under 2-3 sentences)`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't auto-close error alerts without user confirmation`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't nest alerts within other alerts`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't use as primary content area`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `alert-props`, children: `Alert Props` }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `All variants accept the same props. Use the generated Controls and ArgTypes on
this page as the source of truth instead of maintaining a duplicate API table in
MDX.`,
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `related-documentation`,
        children: `Related Documentation`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.a, {
                href: `/docs/migration-validation--documentation`,
                children: `Form Validation`,
              }),
              ` — Using alerts in
validation flows`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.a, {
                href: `/docs/documentation-style-guide--documentation`,
                children: `Accessibility Guidelines`,
              }),
              ` —
Announcement and interaction standards`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.a, {
                href: `/docs/documentation-style-guide--documentation`,
                children: `Design Tokens`,
              }),
              ` — Colors and
spacing`,
            ],
          }),
          `
`,
        ],
      }),
    ],
  });
}
function h(e = {}) {
  let { wrapper: t } = { ...u(), ...e.components };
  return t ? (0, g.jsx)(t, { ...e, children: (0, g.jsx)(m, { ...e }) }) : m(e);
}
var g;
function _() {
  return (_ = e(() => {
    ((g = t()), d(), r(), f());
  }))();
}
_();
export { h as default };
