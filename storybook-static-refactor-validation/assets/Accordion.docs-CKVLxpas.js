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
import { n as f, t as p } from './Accordion.stories-BIoXoSjm.js';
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
          children: `Collapsible content sections for organizing information hierarchically`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `accordion-components`,
        children: `Accordion Components`,
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `The Accordion system provides expandable/collapsible sections for organizing
complex information. It consists of two key components: `,
          (0, g.jsx)(t.code, { children: `CustomAccordion` }),
          ` (the
container) and `,
          (0, g.jsx)(t.code, { children: `CustomAccordionBody` }),
          ` (individual items).`,
        ],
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
              (0, g.jsx)(t.strong, { children: `Multi-step wizards` }),
              ` — Accordion-based form workflows`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `FAQ sections` }),
              ` — Frequently asked questions`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Settings panels` }),
              ` — Grouped configuration options`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Product specifications` }),
              ` — Detailed information organization`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Disclosure hierarchies` }),
              ` — Progressive information revelation`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, { id: `key-features`, children: `Key Features` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Keyboard Navigation` }),
              ` — Native Bootstrap accordion button interaction`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `ARIA Semantics` }),
              ` — Button expansion state and panel relationships from React
Bootstrap`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Multi-line Headers` }),
              ` — Support for complex header layouts`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Bootstrap Integration` }),
              ` — NMI design system styling`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.strong, { children: `Default first section` }),
              ` — The wrapper opens the first item by default`,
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
        id: `accordion-variations`,
        children: `Accordion Variations`,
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
        id: `implementation-guide`,
        children: `Implementation Guide`,
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `basic-accordion-setup`,
        children: `Basic Accordion Setup`,
      }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import { CustomAccordion, CustomAccordionBody } from '@/components/Accordion';

export function BasicAccordion() {
  return (
    <CustomAccordion>
      <CustomAccordionBody eventKey='0' name='Section One'>
        Content for section one
      </CustomAccordionBody>
      <CustomAccordionBody eventKey='1' name='Section Two'>
        Content for section two
      </CustomAccordionBody>
    </CustomAccordion>
  );
}
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `multi-line-header-example`,
        children: `Multi-Line Header Example`,
      }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `import { CustomAccordion, CustomAccordionBody } from '@/components/Accordion';

export function MultiLineAccordion() {
  return (
    <CustomAccordion>
      <CustomAccordionBody
        eventKey='0'
        name='Organization Name'
        namePartTwo='ABN: 12 345 678 901'
        namePartThree='Type: Educational Institution'
      >
        Detailed organization information goes here...
      </CustomAccordionBody>
    </CustomAccordion>
  );
}
`,
        }),
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `The generated Controls and ArgTypes above are the source of truth for
`,
          (0, g.jsx)(t.code, { children: `CustomAccordion` }),
          ` props. `,
          (0, g.jsx)(t.code, { children: `CustomAccordionBody` }),
          ` is demonstrated through the
stories on this page; keep its prop names and descriptions in TypeScript and
JSDoc rather than duplicating a hand-maintained MDX API table.`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `multi-line-header-structure`,
        children: `Multi-Line Header Structure`,
      }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `The header supports three levels of information:`,
      }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `<CustomAccordionBody
  eventKey='0'
  name='Main Title'
  namePartTwo='Secondary Information'
  namePartThree='Tertiary Information'
>
  Content here
</CustomAccordionBody>
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.p, { children: `CSS classes for styling:` }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.code, { children: `accordion-body-name` }),
              ` — Primary header (bold/large)`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.code, { children: `accordion-body-name-part-two` }),
              ` — Secondary info (smaller text)`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.code, {
                children: `accordion-body-name-part-three`,
              }),
              ` — Tertiary info (smallest)`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `accessibility-features`,
        children: `Accessibility Features`,
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `keyboard-navigation`,
        children: `Keyboard Navigation`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.code, { children: `Tab` }),
              ` — Navigate between accordion headers`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.code, { children: `Enter` }),
              ` / `,
              (0, g.jsx)(t.code, { children: `Space` }),
              ` — Toggle section expand/collapse`,
            ],
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `screen-reader-support`,
        children: `Screen Reader Support`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              `Proper `,
              (0, g.jsx)(t.code, { children: `role="button"` }),
              ` attributes on headers`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.code, { children: `aria-expanded` }),
              ` indicates open/closed state`,
            ],
          }),
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.code, { children: `aria-controls` }),
              ` links header to content panel`,
            ],
          }),
          `
`,
          (0, g.jsx)(t.li, { children: `Descriptive labels for each section` }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `focus-management`,
        children: `Focus Management`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsx)(t.li, {
            children: `Visible focus indicators on all interactive elements`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Logical tab order through accordion items`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Focus remains on clicked header after toggle`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `common-patterns`, children: `Common Patterns` }),
      `
`,
      (0, g.jsx)(t.h3, { id: `faq-section`, children: `FAQ Section` }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `<CustomAccordion>
  <CustomAccordionBody eventKey='0' name='What is this service?'>
    Service description...
  </CustomAccordionBody>
  <CustomAccordionBody eventKey='1' name='How do I sign up?'>
    Sign-up instructions...
  </CustomAccordionBody>
  <CustomAccordionBody eventKey='2' name='What are the fees?'>
    Pricing information...
  </CustomAccordionBody>
</CustomAccordion>
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h3, {
        id: `multi-step-wizard`,
        children: `Multi-Step Wizard`,
      }),
      `
`,
      (0, g.jsx)(t.pre, {
        children: (0, g.jsx)(t.code, {
          className: `language-tsx`,
          children: `<CustomAccordion id='request-steps'>
  <CustomAccordionBody eventKey='0' name='Step 1: Personal Details'>
    {/* Step 1 form fields */}
  </CustomAccordionBody>
  <CustomAccordionBody eventKey='1' name='Step 2: Organization'>
    {/* Step 2 form fields */}
  </CustomAccordionBody>
  <CustomAccordionBody eventKey='2' name='Step 3: Review & Submit'>
    {/* Step 3 summary and submit */}
  </CustomAccordionBody>
</CustomAccordion>
`,
        }),
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `styling-with-nmi-design-system`,
        children: `Styling with NMI Design System`,
      }),
      `
`,
      (0, g.jsx)(t.p, {
        children: `The accordion uses Bootstrap classes with NMI customizations:`,
      }),
      `
`,
      (0, g.jsxs)(t.ul, {
        children: [
          `
`,
          (0, g.jsxs)(t.li, {
            children: [
              (0, g.jsx)(t.code, { children: `wizard-accordion` }),
              ` — NMI-specific accordion styling`,
            ],
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `SCSS variables for colors and spacing`,
          }),
          `
`,
          (0, g.jsx)(t.li, {
            children: `Responsive design for mobile and desktop`,
          }),
          `
`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, { id: `best-practices`, children: `Best Practices` }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `✅ Use meaningful, descriptive headers`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Keep content organized and scannable`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Use multi-line headers for complex information`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Ensure keyboard navigation works smoothly`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Test with screen readers`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `✅ Provide clear visual indication of expanded state`,
        ],
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `❌ Don't hide critical information in collapsed sections`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't use for simple on/off toggles (use Switch instead)`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't nest accordions too deeply (2-3 levels maximum)`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't make all items expanded by default`,
          (0, g.jsx)(t.br, {}),
          `
`,
          `❌ Don't use ambiguous headers`,
        ],
      }),
      `
`,
      (0, g.jsx)(t.h2, {
        id: `bootstrap-reference`,
        children: `Bootstrap Reference`,
      }),
      `
`,
      (0, g.jsxs)(t.p, {
        children: [
          `Built on
`,
          (0, g.jsx)(t.a, {
            href: `https://react-bootstrap.github.io/components/accordion/`,
            rel: `nofollow`,
            children: `React Bootstrap Accordion`,
          }),
          `
with NMI-specific customizations applied via CSS classes and SCSS variables.`,
        ],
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
                children: `Forms & Validation`,
              }),
              ` — Validation
schema and form contracts`,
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
Accessibility and interaction standards`,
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
