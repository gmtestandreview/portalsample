'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './types-ByCYDKcu.js';
import { D as i, E as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './ContactLink-DcaB_pQf.js';
import { n as c, t as l } from './useHtmlTitle-BpYmpedM.js';
import { n as u, t as d } from './useBodyClass-2A_FMJQt.js';
import { n as f, t as p } from './HeaderIntroText-DhTdJ8B-.js';
var m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (i(),
      n(),
      o(),
      l(),
      d(),
      f(),
      (m = t()),
      (h = `Please wait a few minutes before trying again or return to the dashboard to continue.`),
      (g = `Please check the web address you entered is correct and try again or return to the dashboard to continue.`),
      (_ = {
        body: `Please wait a minute before reloading this page to try again.`,
        heading: `Oops - An unexpected error has occurred`,
        secondaryBody: `Alternatively please go back to the dashboard to start over.`,
        title: `Server error | NMI Services portal`,
      }),
      (v = new Map([
        [
          r.Forbidden,
          {
            body: g,
            heading: `Oops - Forbidden`,
            intro: `The page you're looking for is not accessible.`,
            statusLabel: String(r.Forbidden),
            title: `Forbidden | NMI Services portal`,
          },
        ],
        [
          r.NotFound,
          {
            body: g,
            heading: `Oops - Page not found`,
            intro: `The page you're looking for no longer exists or has moved.`,
            statusLabel: String(r.NotFound),
            title: `Page not found | NMI Services portal`,
          },
        ],
        [
          r.Conflict,
          {
            body: g,
            heading: `Oops - Conflict`,
            intro: `The record you are editing cannot be updated because the existing record is newer.`,
            statusLabel: String(r.Conflict),
            title: `Conflict | NMI Services portal`,
          },
        ],
        [
          r.Gone,
          {
            body: g,
            heading: `Oops - Not Available`,
            intro: `The page you're looking for is no longer available.`,
            statusLabel: String(r.Gone),
            title: `Not Available | NMI Services portal`,
          },
        ],
        [
          r.PreconditionFailed,
          {
            body: h,
            heading: `Oops - A precondition failed error has occurred`,
            intro: `The page you're trying to access has encountered an error.`,
            statusLabel: String(r.PreconditionFailed),
            title: `Precondition Failed | NMI Services portal`,
          },
        ],
        [
          r.UnprocessableEntity,
          {
            body: h,
            heading: `Oops - Unprocessable.`,
            intro: `The page you're trying to access has encountered an error.`,
            statusLabel: String(r.UnprocessableEntity),
            title: `Unprocessable | NMI Services portal`,
          },
        ],
        [r.InternalServerError, _],
        [
          r.ServiceUnavailable,
          {
            body: h,
            heading: `Oops - Service unavailable.`,
            intro: `The page you're trying to access has encountered an error.`,
            statusLabel: String(r.ServiceUnavailable),
            title: `Service Unavailable | NMI Services portal`,
          },
        ],
      ])),
      (y = ({ status: e }) => {
        let t = v.get(e) ?? _;
        return (
          c(t.title),
          u(`http-error`),
          (0, m.jsxs)(a, {
            className: `py-5`,
            children: [
              (0, m.jsxs)(`h1`, {
                id: `page-title`,
                tabIndex: -1,
                children: [
                  t.heading,
                  t.statusLabel &&
                    (0, m.jsxs)(m.Fragment, {
                      children: [
                        ` `,
                        (0, m.jsx)(`span`, {
                          className: `visually-hidden`,
                          children: t.statusLabel,
                        }),
                      ],
                    }),
                ],
              }),
              t.intro &&
                (0, m.jsx)(p, { className: `mb-2`, children: t.intro }),
              (0, m.jsxs)(`p`, {
                className: `mb-6`,
                children: [
                  t.body,
                  t.secondaryBody &&
                    (0, m.jsxs)(m.Fragment, {
                      children: [(0, m.jsx)(`br`, {}), t.secondaryBody],
                    }),
                ],
              }),
              (0, m.jsx)(s, {}),
            ],
          })
        );
      }));
    try {
      ((y.displayName = `ErrorDisplay`),
        (y.__docgenInfo = {
          description: `Displays the error content associated with an HTTP status code.`,
          displayName: `ErrorDisplay`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/ErrorBoundary/ErrorDisplay.tsx`,
          methods: [],
          props: {
            status: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/ErrorBoundary/ErrorDisplay.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `status`,
              required: !0,
              tags: {},
              type: { name: `number` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { b as n, y as t };
