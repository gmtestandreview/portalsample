'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { b as t, c as n, l as r, w as i } from './iframe-CffCyD2k.js';
import { c as a, g as o, t as s, y as c } from './react-runtime-CRRwjgl8.js';
import { n as l, t as u } from './types-ByCYDKcu.js';
import { I as d, L as f } from './ui-CQTUr4_P.js';
import { n as p, t as m } from './hashLink-DAxqp-VX.js';
var h, g;
function _() {
  return (_ = e(() => {
    ((h = (e) => `type` in e && typeof e.type == `string`),
      (g = (e, t = ``, n = {}) => (
        typeof e != `object` ||
          !e ||
          Object.entries(e).forEach(([e, r]) => {
            if (typeof r != `object` || !r) return;
            let i = t === `` ? e : `${t}.${e}`;
            h(r)
              ? typeof r.message == `string` &&
                r.message !== `` &&
                Object.defineProperty(n, i, {
                  configurable: !0,
                  enumerable: !0,
                  value: r.message,
                  writable: !0,
                })
              : g(r, i, n);
          }),
        n
      )));
  }))();
}
var v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    ((v = c()),
      f(),
      t(),
      a(),
      p(),
      l(),
      n(),
      _(),
      (y = o()),
      (b = (e) => e != null && `errors` in e),
      (x = () =>
        setTimeout(() => {
          let e = document.querySelector(`#form-error-summary`);
          (e &&
            typeof e.scrollIntoView == `function` &&
            e.scrollIntoView({ behavior: `smooth`, block: `start` }),
            e?.focus());
        }, 100)),
      (S = (e, t, n) =>
        n
          ? (0, y.jsx)(
              `li`,
              {
                children: (0, y.jsx)(`span`, {
                  className: `text-danger fw-bold`,
                  children: t,
                }),
              },
              e,
            )
          : (0, y.jsx)(
              `li`,
              {
                children: (0, y.jsx)(m, {
                  to: `#${e}`,
                  className: `text-danger fw-bold`,
                  children: t,
                }),
              },
              e,
            )),
      (C = (e, t, n = `.`) => {
        let r = (e) => {
            let t = e
              .replace(/[A-Z](?=[A-Z][a-z])/g, `$& `)
              .replace(/([a-z\d])([A-Z])/g, `$1 $2`)
              .replace(/[_-]+/g, ` `)
              .trim();
            return (
              t && `${t.charAt(0).toUpperCase()}${t.slice(1).toLowerCase()}`
            );
          },
          i = e.split(n),
          a = ``;
        return (
          i.forEach((e, n) => {
            Number.isNaN(+e)
              ? ((t && n < t) || !t) && (a = a.concat(`${r(e)}: `))
              : (a = a.concat(`(#${+e + 1}): `));
          }),
          a
        );
      }),
      (w = ({ children: e }) =>
        (0, y.jsxs)(d, {
          variant: `danger`,
          role: `alert`,
          'aria-live': `assertive`,
          id: `form-error-summary`,
          'data-testid': `form-error-summary`,
          className: `d-flex`,
          tabIndex: -1,
          children: [
            (0, y.jsx)(`div`, {
              className: `d-flex justify-content-center justify-content-md-start mb-3 mb-md-0`,
              children: (0, y.jsx)(`div`, {
                className: `bgCircle me-3`,
                children: (0, y.jsx)(`i`, {
                  className: `icon-warning`,
                  'aria-hidden': `true`,
                }),
              }),
            }),
            (0, y.jsx)(`div`, { children: e }),
          ],
        })),
      (T = (e, t) =>
        (0, y.jsxs)(w, {
          children: [
            (0, y.jsx)(d.Heading, {
              as: `h2`,
              className: `h5 fw-normal`,
              children: `The following issue(s) must be corrected before you can continue:`,
            }),
            (0, y.jsx)(`ul`, {
              children: Object.entries(e).map(([e, n]) =>
                S(e, `${C(e, 1)}${n}`, t),
              ),
            }),
          ],
        })),
      (E = (e) =>
        (0, y.jsx)(w, {
          children: (0, y.jsx)(`span`, {
            className: `text-danger fw-bold`,
            children: e,
          }),
        })),
      (D = (e, t) =>
        Object.fromEntries(
          Object.entries(e).flatMap(([e, n]) => {
            let r = n[0];
            if (r === void 0) return [];
            let i = e;
            return (
              t && (i = i.replace(t, ``)),
              (i = i.replaceAll(`[`, `.`).replaceAll(`]`, ``)),
              (i = i
                .split(`.`)
                .map((e) => `${e.charAt(0).toLowerCase()}${e.slice(1)}`)
                .join(`.`)),
              [[i, r]]
            );
          }),
        )),
      (O = ({
        hasErrors: e,
        isSubmitting: t,
        isValidating: n,
        submitCount: r,
      }) => {
        let i = (0, v.useRef)(0),
          a = (0, v.useRef)(void 0);
        ((0, v.useEffect)(() => {
          t ||
            n ||
            !e ||
            r === i.current ||
            ((i.current = r), (a.current = x()));
        }, [e, t, n, r]),
          (0, v.useEffect)(
            () => () => {
              clearTimeout(a.current);
            },
            [],
          ));
      }),
      (k = ({ disableLinkedError: e }) => {
        let {
            errors: t,
            submitCount: n,
            isValidating: r,
            isSubmitting: a,
          } = i(),
          o = n > 0 ? g(t) : {},
          s = Object.keys(o).length > 0;
        return (
          O({ hasErrors: s, isSubmitting: a, isValidating: r, submitCount: n }),
          s ? T(o, e) : null
        );
      }),
      (A = ({
        serverErrors: e,
        prefixToRemove: t,
        disableLinkedError: n,
        isWafViolation: i,
      }) => {
        if (
          ((0, v.useEffect)(() => {
            if (e) {
              let e = x();
              return () => {
                clearTimeout(e);
              };
            }
          }, [e]),
          b(e))
        ) {
          let { errors: r } = e;
          if (r) return T(D(r, t), n);
        }
        if (i)
          return E(
            (0, y.jsxs)(y.Fragment, {
              children: [
                (0, y.jsx)(`p`, {
                  className: `fw-bold`,
                  children: `An error has occurred. This form contains invalid characters.`,
                }),
                (0, y.jsx)(`p`, {
                  className: `mb-0`,
                  children: `Please avoid special characters and where possible use only letters, numbers, comma and period separators before trying again.`,
                }),
              ],
            }),
          );
        if (e) {
          let t;
          switch (e.status) {
            case u.Conflict:
              t = (0, y.jsx)(`p`, {
                className: `fw-bold`,
                children: `Another person has already saved this page. Your changes have not been saved.`,
              });
              break;
            case u.UnprocessableEntity:
              t = (0, y.jsxs)(`p`, {
                className: `fw-bold`,
                children: [
                  `Another person has already submitted this form. Please`,
                  (0, y.jsx)(s, {
                    to: `/dashboard`,
                    children: ` go to the Dashboard `,
                  }),
                  `to view the submitted form.`,
                ],
              });
              break;
            case u.Forbidden:
              t = (0, y.jsx)(`p`, {
                className: `fw-bold`,
                children: `We are unable to process your request. Your changes have not been saved. Please contact support.`,
              });
              break;
            default:
              t = (0, y.jsx)(`p`, {
                className: `fw-bold`,
                children: `Server error`,
              });
          }
          return E(t);
        }
        return (0, y.jsx)(k, { ...r({ disableLinkedError: n }) });
      }));
    try {
      ((A.displayName = `ErrorSummary`),
        (A.__docgenInfo = {
          description: `Summarizes form errors and provides links to fields that need attention.`,
          displayName: `ErrorSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/forms/ErrorSummary/index.tsx`,
          methods: [],
          props: {
            disableLinkedError: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/ErrorSummary/types.ts`,
                  name: `ErrorSummaryProps`,
                },
              ],
              description: ``,
              name: `disableLinkedError`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/ErrorSummary/types.ts`,
                name: `ErrorSummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            serverErrors: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/ErrorSummary/types.ts`,
                  name: `ErrorSummaryProps`,
                },
              ],
              description: ``,
              name: `serverErrors`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/ErrorSummary/types.ts`,
                name: `ErrorSummaryProps`,
              },
              required: !1,
              tags: {},
              type: {
                name: `ProblemDetails | ValidationProblemDetails | undefined`,
              },
            },
            prefixToRemove: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/ErrorSummary/types.ts`,
                  name: `ErrorSummaryProps`,
                },
              ],
              description: ``,
              name: `prefixToRemove`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/ErrorSummary/types.ts`,
                name: `ErrorSummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            isWafViolation: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/forms/ErrorSummary/types.ts`,
                  name: `ErrorSummaryProps`,
                },
              ],
              description: ``,
              name: `isWafViolation`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/forms/ErrorSummary/types.ts`,
                name: `ErrorSummaryProps`,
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
export { j as n, A as t };
