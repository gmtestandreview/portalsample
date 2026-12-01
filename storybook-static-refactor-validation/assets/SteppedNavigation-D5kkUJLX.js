'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { D as n, E as r } from './ui-CQTUr4_P.js';
import { n as i, t as a } from './Stepper-D68WAvHd.js';
var o, s;
function c() {
  return (c = e(() => {
    (n(),
      i(),
      (o = t()),
      (s = (e) => {
        let { activeStep: t, steps: n, id: i, interactive: s } = e,
          c = n.findIndex((e) => !e.completed);
        return (0, o.jsxs)(r, {
          'data-testid': i,
          children: [
            (0, o.jsx)(`h2`, {
              id: `step-nav`,
              className: `visually-hidden`,
              children: `Form progress`,
            }),
            (0, o.jsx)(`ul`, {
              className: `stepped-navigation`,
              'aria-labelledby': `step-nav`,
              children: n.map((e, n) => {
                let r = t === n,
                  i = c === -1 || c >= n,
                  l = [
                    r ? `current-step` : ``,
                    e.completed ? `completed-step` : ``,
                  ]
                    .filter(Boolean)
                    .join(` `),
                  u = `not completed`;
                return (
                  e.completed &&
                    (u = r ? `current and completed ` : `completed `),
                  (0, o.jsx)(
                    `li`,
                    {
                      className: l,
                      'aria-current': r,
                      children: (0, o.jsxs)(`div`, {
                        className: `step-container`,
                        children: [
                          s && i && !r
                            ? (0, o.jsxs)(o.Fragment, {
                                children: [
                                  (0, o.jsxs)(`a`, {
                                    href: e.path,
                                    className: `step-icon`,
                                    children: [
                                      (0, o.jsx)(`img`, {
                                        src: a,
                                        alt: ``,
                                        'aria-hidden': `true`,
                                      }),
                                      (0, o.jsx)(`span`, {
                                        className: `step-number`,
                                        children: n + 1,
                                      }),
                                    ],
                                  }),
                                  (0, o.jsx)(`a`, {
                                    href: e.path,
                                    className: `step-name`,
                                    children: e.title,
                                  }),
                                ],
                              })
                            : (0, o.jsxs)(o.Fragment, {
                                children: [
                                  (0, o.jsxs)(`div`, {
                                    className: `step-icon`,
                                    children: [
                                      (0, o.jsx)(`img`, {
                                        src: a,
                                        alt: ``,
                                        'aria-hidden': `true`,
                                      }),
                                      (0, o.jsx)(`span`, {
                                        className: `step-number`,
                                        children: n + 1,
                                      }),
                                    ],
                                  }),
                                  (0, o.jsx)(`div`, {
                                    className: `step-name`,
                                    children: e.title,
                                  }),
                                ],
                              }),
                          (0, o.jsx)(`span`, {
                            className: `visually-hidden`,
                            children: u,
                          }),
                        ],
                      }),
                    },
                    `stepnav-${n.toString()}`,
                  )
                );
              }),
            }),
          ],
        });
      }));
    try {
      ((s.displayName = `SteppedNavigation`),
        (s.__docgenInfo = {
          description: `Displays the current position in a sequence of steps.`,
          displayName: `SteppedNavigation`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/SteppedNavigation/index.tsx`,
          methods: [],
          props: {
            activeStep: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SteppedNavigation/types.ts`,
                  name: `SteppedNavigationProps`,
                },
              ],
              description: ``,
              name: `activeStep`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SteppedNavigation/types.ts`,
                name: `SteppedNavigationProps`,
              },
              required: !0,
              tags: {},
              type: { name: `number` },
            },
            steps: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SteppedNavigation/types.ts`,
                  name: `SteppedNavigationProps`,
                },
              ],
              description: ``,
              name: `steps`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SteppedNavigation/types.ts`,
                name: `SteppedNavigationProps`,
              },
              required: !0,
              tags: {},
              type: { name: `SteppedNavigationStep[]` },
            },
            id: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SteppedNavigation/types.ts`,
                  name: `SteppedNavigationProps`,
                },
              ],
              description: ``,
              name: `id`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SteppedNavigation/types.ts`,
                name: `SteppedNavigationProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            interactive: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SteppedNavigation/types.ts`,
                  name: `SteppedNavigationProps`,
                },
              ],
              description: ``,
              name: `interactive`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SteppedNavigation/types.ts`,
                name: `SteppedNavigationProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { c as n, s as t };
