'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { c as t, g as n, p as r, t as i } from './react-runtime-CRRwjgl8.js';
import { D as a, E as o, O as s, c, k as l, s as u } from './ui-CQTUr4_P.js';
import { n as d, t as f } from './useHtmlTitle-BpYmpedM.js';
import { n as p, t as m } from './useBodyClass-2A_FMJQt.js';
import { n as h, t as g } from './HeaderIntroText-DhTdJ8B-.js';
import { i as _, t as v } from './hooks-U-__0z3o.js';
import { n as y, p as b } from './helperFunctions-o35Al9dn.js';
import { n as x, t as S } from './FormBanner-KnPp25KL.js';
var C, w;
function T() {
  return (T = e(() => {
    (l(),
      c(),
      a(),
      t(),
      f(),
      m(),
      v(),
      h(),
      x(),
      b(),
      (C = n()),
      (w = () => {
        let e = _(),
          { id: t } = r();
        (d(`Request for quote created successfully | NMI Services portal`),
          p(`account-created`));
        let n = e?.details;
        return (0, C.jsxs)(C.Fragment, {
          children: [
            (0, C.jsx)(S, {
              title: `Testing and calibration service - Request for quote`,
              showSaveAndExitButton: !1,
              refTitle: `Ref ID: ${t ?? ``}`,
              subTitle: y(n),
              showGoToDashboardButton: !0,
            }),
            (0, C.jsx)(o, {
              fluid: !0,
              id: `main`,
              role: `main`,
              className: `px-0`,
              tabIndex: -1,
              children: (0, C.jsx)(o, {
                className: `py-5`,
                children: (0, C.jsx)(u, {
                  className: `mb-5`,
                  children: (0, C.jsxs)(s, {
                    sm: 12,
                    md: 10,
                    lg: 8,
                    className: `mx-auto`,
                    children: [
                      (0, C.jsx)(`h1`, {
                        id: `page-title`,
                        tabIndex: -1,
                        children: `Your request has been submitted`,
                      }),
                      (0, C.jsx)(g, {
                        children: `We have received your request for Testing and Calibration services and will review it shortly. If we need additional information, we will reach out to the contact person listed in your request.`,
                      }),
                      (0, C.jsx)(`p`, {
                        children: `When a quotation offer to perform Testing and Calibration services is available, we will notify the contact person provided and the quotation can be progressed through this portal.`,
                      }),
                      (0, C.jsxs)(`p`, {
                        children: [
                          `Your feedback about using the portal is important to us. Please take the time to complete this `,
                          (0, C.jsx)(i, {
                            to: `https://industry.au1.qualtrics.com/jfe/form/SV_9X41DIbsi8FvCQu`,
                            rel: `external noopener noreferrer`,
                            target: `_blank`,
                            children: `short survey`,
                          }),
                          ` about your experience.`,
                        ],
                      }),
                      (0, C.jsx)(`div`, {
                        className: `d-grid d-md-block`,
                        children: (0, C.jsx)(i, {
                          'data-testid': `go-to-dashboard-button`,
                          to: `/dashboard`,
                          className: `btn btn-primary`,
                          children: `Go to dashboard`,
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          ],
        });
      }));
    try {
      ((w.displayName = `created`),
        (w.__docgenInfo = {
          description: `Shows the confirmation page after a quote request is submitted.`,
          displayName: `created`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/created/index.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { T as n, w as t };
