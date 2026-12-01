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
import { n as f, t as p } from './PrimaryButton.stories-22AGAQy-.js';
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
        children: (0, g.jsx)(t.p, {
          children: `A prominent call-to-action button following the NMI design system`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `primary-button`, children: `Primary Button` }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `The primary button is used for the main action on a page or dialog. It draws
attention and encourages user interaction.`,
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
              (0, g.jsx)(t.strong, { children: `Main form submissions` }),
              ` — "Submit", "Save", "Continue"`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Primary actions` }),
              ` — "Create", "Download", "Publish"`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Call-to-action buttons` }),
              ` — Desktop and mobile CTAs`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `accessibility`, children: `Accessibility` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Full keyboard support (Tab, Enter, Space)`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Proper ARIA attributes for disabled state`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `High contrast ratio (WCAG AA compliant)`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Screen reader announcements for disabled state`,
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
      (0, g.jsx)(t.h2, { id: `variations`, children: `Variations` }),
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
      (0, g.jsx)(t.h2, { id: `code-examples`, children: `Code Examples` }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `light-mode-default`,
        children: `Light Mode (Default)`,
      }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import PrimaryButton from '@/components/Buttons/PrimaryButton';

export function LightModeExample() {
  return (
    <PrimaryButton onClick={() => alert('Clicked!')}>Submit</PrimaryButton>
  );
}
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `dark-mode`, children: `Dark Mode` }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import PrimaryButton from '@/components/Buttons/PrimaryButton';

export function DarkModeExample() {
  return (
    <PrimaryButton mode='dark' onClick={() => alert('Clicked!')}>
      Save Changes
    </PrimaryButton>
  );
}
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `disabled-state`, children: `Disabled State` }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import PrimaryButton from '@/components/Buttons/PrimaryButton';

export function DisabledExample() {
  return <PrimaryButton disabled>Processing...</PrimaryButton>;
}
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `props-api`, children: `Props API` }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `Use the generated Controls and ArgTypes above as the source of truth for
`,
          (0, g.jsx)(t.code, { children: `PrimaryButton` }),
          ` props. Keep prop names, native button attributes, and mode
descriptions in TypeScript and JSDoc rather than duplicating a hand-maintained
MDX API table.`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `design-system-integration`,
        children: `Design System Integration`,
      }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `The Primary Button follows the NMI design system specifications:`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Light Mode` }),
              `: Default NMI primary action treatment from `,
              (0, g.jsx)(t.code, { children: `btn-primary` }),
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Dark Mode` }),
              `: Alternate NMI primary treatment from `,
              (0, g.jsx)(t.code, { children: `btn-primary-dark` }),
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Disabled` }),
              `: Native disabled state forwarded through React Aria button
behaviour`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Hover` }),
              `: Theme-owned hover treatment from the button SCSS`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Focus` }),
              `: Visible focus ring for keyboard navigation`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `Colour values live in `,
          (0, g.jsx)(t.code, {
            children: `ClientApp/src/styles/_variables.scss`,
          }),
          ` and
`,
          (0, g.jsx)(t.code, {
            children: `ClientApp/src/styles/_buttons.scss`,
          }),
          `; do not copy hex values into this page.`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `best-practices`, children: `Best Practices` }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `✅ Use for primary/main actions only`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Use clear, action-oriented labels`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Ensure sufficient contrast ratio`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Provide visual feedback on hover/focus`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Test with keyboard navigation`,
        ],
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `❌ Don't use multiple primary buttons in one section`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't use for secondary or tertiary actions`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't disable without explanation`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't use overly long button text`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `related-components`,
        children: `Related Components`,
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
                href: `/docs/components-buttons-secondarybutton--documentation`,
                children: `SecondaryButton`,
              }),
              ` —
For secondary actions`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.a, {
                href: `/docs/components-alert--documentation`,
                children: `Alert Component`,
              }),
              ` — For success/error
messages`,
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
              ` — Color and
spacing system`,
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
