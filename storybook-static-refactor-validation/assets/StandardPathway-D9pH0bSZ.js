'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, t as r } from './react-runtime-CRRwjgl8.js';
import { A as i, j as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './DI_CoatOfArms-BL3GtDpR.js';
import { n as c, t as l } from './BodyText-DhNuSD8g.js';
var u, d;
function f() {
  return (f = e(() => {
    (a(),
      (u = n()),
      (d = (e) => {
        let { linkDescription: t } = e;
        return (0, u.jsxs)(i.Footer, {
          as: `span`,
          bsPrefix: `standard-pathway-footer`,
          children: [
            (0, u.jsx)(`i`, { className: `icon me-3`, 'aria-hidden': `true` }),
            (0, u.jsx)(`span`, { children: t }),
          ],
        });
      }));
    try {
      ((d.displayName = `StandardFooter`),
        (d.__docgenInfo = {
          description: ``,
          displayName: `StandardFooter`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/tiles/StandardPathway/StandardFooter.tsx`,
          methods: [],
          props: {
            linkDescription: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardPathwayFooterProps`,
                },
              ],
              description: ``,
              name: `linkDescription`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardPathwayFooterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (a(),
      o(),
      (p = n()),
      (m = (e) => {
        let { linkDescription: t } = e;
        return (0, p.jsxs)(i.Footer, {
          as: `span`,
          bsPrefix: `standard-pathway-footer`,
          children: [
            (0, p.jsx)(`img`, {
              src: s,
              alt: `Australian Government Coat of Arms`,
              className: `me-3 digital-identity`,
            }),
            (0, p.jsx)(`span`, { children: t }),
          ],
        });
      }));
    try {
      ((m.displayName = `DigitalIdentityFooter`),
        (m.__docgenInfo = {
          description: ``,
          displayName: `DigitalIdentityFooter`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/tiles/StandardPathway/DigitalIdentityFooter.tsx`,
          methods: [],
          props: {
            linkDescription: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardPathwayFooterProps`,
                },
              ],
              description: ``,
              name: `linkDescription`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardPathwayFooterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
var g, _, v, y, b;
function x() {
  return (x = e(() => {
    (a(),
      t(),
      c(),
      f(),
      h(),
      (g = n()),
      (_ = (e) => {
        let {
          title: t,
          bodyText: n,
          linkDescription: r,
          digitalIdentity: a,
        } = e;
        return (0, g.jsxs)(g.Fragment, {
          children: [
            (0, g.jsxs)(i.Body, {
              bsPrefix: `standard-pathway-body`,
              children: [
                (0, g.jsx)(i.Title, {
                  as: `h3`,
                  className: `mt-0`,
                  children: t,
                }),
                n
                  ? (0, g.jsx)(i.Text, {
                      as: `div`,
                      children: (0, g.jsx)(l, { children: n }),
                    })
                  : null,
              ],
            }),
            a
              ? (0, g.jsx)(m, { linkDescription: r })
              : (0, g.jsx)(d, { linkDescription: r }),
          ],
        });
      }),
      (v = (e) => {
        let { target: t, linkHref: n, ...r } = e;
        return (0, g.jsxs)(i, {
          as: `a`,
          target: t,
          bsPrefix: `standard-pathway`,
          href: n,
          rel: t === `_blank` ? `noopener noreferrer nofollow` : void 0,
          children: [
            t === `_blank` &&
              (0, g.jsx)(`span`, {
                className: `visually-hidden`,
                children: ` Opens in a new tab`,
              }),
            (0, g.jsx)(_, { ...r }),
          ],
        });
      }),
      (y = (e) => {
        let { to: t, ...n } = e;
        return (0, g.jsx)(i, {
          as: r,
          to: t,
          bsPrefix: `standard-pathway`,
          'data-pii': `login`,
          children: (0, g.jsx)(_, { ...n }),
        });
      }),
      (b = (e) => {
        let { type: t } = e;
        return t === `external`
          ? (0, g.jsx)(v, { ...e })
          : (0, g.jsx)(y, { ...e });
      }));
    try {
      ((b.displayName = `StandardPathway`),
        (b.__docgenInfo = {
          description: `Renders a pathway card with its content and destination link.`,
          displayName: `StandardPathway`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/tiles/StandardPathway/index.tsx`,
          methods: [],
          props: {
            type: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardInternalPathwayProps`,
                },
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardExternalPathwayProps`,
                },
              ],
              description: ``,
              name: `type`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardInternalPathwayProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `"internal" | "external"`,
                value: [{ value: `"internal"` }, { value: `"external"` }],
              },
            },
            to: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardInternalPathwayProps`,
                },
              ],
              description: ``,
              name: `to`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardInternalPathwayProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            title: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardBasePathwayProps`,
                },
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardBasePathwayProps`,
                },
              ],
              description: ``,
              name: `title`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardBasePathwayProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactNode` },
            },
            bodyText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardBasePathwayProps`,
                },
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardBasePathwayProps`,
                },
              ],
              description: ``,
              name: `bodyText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardBasePathwayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            digitalIdentity: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardBasePathwayProps`,
                },
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardBasePathwayProps`,
                },
              ],
              description: ``,
              name: `digitalIdentity`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardBasePathwayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            linkDescription: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardPathwayFooterProps`,
                },
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardPathwayFooterProps`,
                },
              ],
              description: ``,
              name: `linkDescription`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardPathwayFooterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `ReactNode` },
            },
            linkHref: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardExternalPathwayProps`,
                },
              ],
              description: ``,
              name: `linkHref`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardExternalPathwayProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            target: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                  name: `StandardExternalPathwayProps`,
                },
              ],
              description: ``,
              name: `target`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/tiles/StandardPathway/types.ts`,
                name: `StandardExternalPathwayProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { x as n, b as t };
