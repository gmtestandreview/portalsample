'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { R as n, z as r } from './ui-CQTUr4_P.js';
var i, a, o;
function s() {
  return (s = e(() => {
    (r(),
      (i = t()),
      (a = (e) => {
        let { id: t, containerClassName: r, children: a } = e;
        return (0, i.jsx)(`div`, {
          id: t,
          className: r ?? ``,
          children: (0, i.jsx)(n, {
            defaultActiveKey: `0`,
            bsPrefix: `wizard-accordion`,
            children: a,
          }),
        });
      }),
      (o = (e) => {
        let {
          id: t,
          name: r,
          namePartTwo: a,
          namePartTwoClassName: o = ``,
          namePartThree: s,
          namePartThreeClassName: c = ``,
          eventKey: l,
          children: u,
          className: d,
        } = e;
        return (0, i.jsxs)(n.Item, {
          eventKey: l,
          className: `open`,
          children: [
            (0, i.jsx)(n.Header, {
              id: t,
              children: (0, i.jsxs)(`span`, {
                className: `d-block lh-lg`,
                children: [
                  (0, i.jsx)(`span`, {
                    className: `d-block acd-title`,
                    children: r,
                  }),
                  a
                    ? (0, i.jsx)(`span`, {
                        className: `d-block ${o}`,
                        children: a,
                      })
                    : null,
                  s
                    ? (0, i.jsx)(`span`, {
                        className: `d-block fw-normal text-truncate pre-wrap ${c}`,
                        children: s,
                      })
                    : null,
                ],
              }),
            }),
            (0, i.jsx)(n.Body, { className: d, children: u }),
          ],
        });
      }));
    try {
      ((a.displayName = `CustomAccordion`),
        (a.__docgenInfo = {
          description: `CustomAccordion Component

A collapsible accordion container that manages multiple collapsible sections.
Extends Bootstrap's Accordion with NMI-specific styling (wizard-accordion).

Use this as a wrapper for CustomAccordionBody items.`,
          displayName: `CustomAccordion`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Accordion/index.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {
            param: `props - Component props
props.id - Unique identifier for the accordion container
props.containerClassName - Additional CSS classes for the wrapper div
props.children - CustomAccordionBody items`,
            example: `<CustomAccordion id="main-accordion">
  <CustomAccordionBody eventKey="0" name="Section 1">
    Content goes here
  </CustomAccordionBody>
  <CustomAccordionBody eventKey="1" name="Section 2">
    More content
  </CustomAccordionBody>
</CustomAccordion>`,
            returns: `Rendered accordion container`,
          },
        }));
    } catch {}
    try {
      ((o.displayName = `CustomAccordionBody`),
        (o.__docgenInfo = {
          description: `CustomAccordionBody Component

A collapsible accordion item/section containing a header and body.
Must be used within a CustomAccordion component.

Supports multi-line headers with optional secondary and tertiary text
for displaying additional information or status.`,
          displayName: `CustomAccordionBody`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Accordion/index.tsx`,
          methods: [],
          props: {
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            namePartTwo: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `namePartTwo`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            namePartTwoClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `namePartTwoClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            namePartThree: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `namePartThree`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            namePartThreeClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `namePartThreeClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            nameRHS: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `nameRHS`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            eventKey: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `eventKey`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                  name: `CustomAccordionBodyProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Accordion/types.ts`,
                name: `CustomAccordionBodyProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {
            param: `props - Component props
props.eventKey - Unique key for this accordion item (used for open/close state)
props.name - Primary header text (required)
props.namePartTwo - Secondary header line (optional)
props.namePartTwoClassName - CSS classes for secondary text
props.namePartThree - Tertiary header line (optional, truncated)
props.namePartThreeClassName - CSS classes for tertiary text
props.id - Unique identifier for the item header
props.className - Additional CSS classes for the body content
props.children - Body content (displayed when expanded)`,
            example: `// Basic accordion item
<CustomAccordionBody eventKey="0" name="Step 1: Enter Details">
  Form content here
</CustomAccordionBody>
// With multi-line header
<CustomAccordionBody
  eventKey="1"
  name="Organisation Details"
  namePartTwo="Required information"
  namePartTwoClassName="text-muted small"
  namePartThree="ABN: 00000000000"
  namePartThreeClassName="text-secondary"
>
  Form fields here
</CustomAccordionBody>`,
            returns: `Rendered accordion item with header and body`,
          },
        }));
    } catch {}
  }))();
}
export { o as n, s as r, a as t };
