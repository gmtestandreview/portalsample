'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, t as r } from './react-runtime-CRRwjgl8.js';
import { l as i, t as a } from './auth-D86Cnsxy.js';
import {
  D as o,
  E as s,
  O as c,
  c as l,
  k as u,
  s as d,
} from './ui-CQTUr4_P.js';
import { n as f, t as p } from './Breadcrumb-BS4bgwKn.js';
import { n as m, t as h } from './BackToDashboardButton-CbQdkJGw.js';
import { n as g, t as _ } from './useHtmlTitle-BpYmpedM.js';
import { n as v, t as y } from './useBodyClass-2A_FMJQt.js';
import { n as b, t as x } from './HeaderIntroText-DhTdJ8B-.js';
import { n as S, t as C } from './StandardPathway-D9pH0bSZ.js';
var w, T;
function E() {
  return (E = e(() => {
    (u(),
      o(),
      l(),
      a(),
      t(),
      f(),
      _(),
      y(),
      S(),
      b(),
      m(),
      (w = n()),
      (T = () => {
        let e = i();
        return (
          g(`Help guide | NMI Services portal`),
          v(`help-guide`),
          (0, w.jsxs)(`div`, {
            'aria-live': `off`,
            children: [
              (0, w.jsx)(s, {
                fluid: !0,
                className: `default-banner-background mb-5`,
                children: (0, w.jsxs)(s, {
                  children: [
                    (0, w.jsx)(d, {
                      children: (0, w.jsx)(c, {
                        children: (0, w.jsx)(p, {
                          breadcrumbs: [
                            { to: `/`, text: `Home` },
                            { to: ``, text: `Help guide` },
                          ],
                        }),
                      }),
                    }),
                    (0, w.jsx)(d, {
                      className: `gs-wrapper`,
                      children: (0, w.jsxs)(c, {
                        md: 12,
                        lg: 9,
                        children: [
                          (0, w.jsx)(`h1`, {
                            id: `page-title`,
                            tabIndex: -1,
                            className: `banner-title mb-2`,
                            children: `Help guide`,
                          }),
                          (0, w.jsx)(x, {
                            children: `These resources are designed to save you time with solutions to common issues, helping you troubleshoot and resolve issues on your own.`,
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
              (0, w.jsxs)(s, {
                children: [
                  (0, w.jsx)(`h2`, {
                    className: `visually-hidden`,
                    children: `Please choose from the following help guides:`,
                  }),
                  (0, w.jsx)(d, {
                    className: `mb-2`,
                    children: (0, w.jsx)(c, {
                      children: (0, w.jsx)(`h2`, {
                        children: `Getting started`,
                      }),
                    }),
                  }),
                  (0, w.jsxs)(d, {
                    className: `mb-5`,
                    children: [
                      (0, w.jsx)(c, {
                        md: 4,
                        className: `mb-4`,
                        children: (0, w.jsx)(C, {
                          type: `internal`,
                          title: `How to set up access`,
                          linkDescription: `Learn more`,
                          bodyText: `Step by step guide on setting up access to the NMI Services portal`,
                          to: `/help-guide/how-to-setup-access`,
                        }),
                      }),
                      (0, w.jsx)(c, {
                        md: 4,
                        className: `mb-4`,
                        children: (0, w.jsx)(C, {
                          type: `internal`,
                          title: `Frequently Asked Questions (FAQs)`,
                          linkDescription: `Learn more`,
                          bodyText: `Find answers to common questions and troubleshooting tips in our FAQ section`,
                          to: `/help-guide/faqs`,
                        }),
                      }),
                      (0, w.jsx)(c, {
                        md: 4,
                        className: `mb-4`,
                        children: (0, w.jsx)(C, {
                          type: `external`,
                          title: `Give us your feedback`,
                          linkDescription: ` `,
                          bodyText: `Your feedback about using the portal is important to us. Please take the time to let us know your experience.`,
                          linkHref: `https://industry.au1.qualtrics.com/jfe/form/SV_9X41DIbsi8FvCQu`,
                          target: `_blank`,
                        }),
                      }),
                    ],
                  }),
                  (0, w.jsx)(d, {
                    className: `mt-4`,
                    children: (0, w.jsx)(c, {
                      children: e
                        ? (0, w.jsx)(h, {})
                        : (0, w.jsxs)(r, {
                            'data-testid': `back-to-home`,
                            to: `/`,
                            replace: !0,
                            className: `btn btn-tertiary`,
                            children: [
                              (0, w.jsx)(`i`, {
                                className: `icon-back me-1`,
                                'aria-hidden': `true`,
                              }),
                              ` Back to home`,
                            ],
                          }),
                    }),
                  }),
                ],
              }),
            ],
          })
        );
      }));
    try {
      ((T.displayName = `helpguide`),
        (T.__docgenInfo = {
          description: `Displays the portal help guide and its available topics.`,
          displayName: `helpguide`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/help-guide/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { E as n, T as t };
