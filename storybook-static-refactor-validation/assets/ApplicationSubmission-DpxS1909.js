'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { V as t, ht as n } from './iframe-CffCyD2k.js';
import { c as r, g as i, n as a, y as o } from './react-runtime-CRRwjgl8.js';
import { d as s, t as c } from './auth-D86Cnsxy.js';
import { n as l, t as u } from './BlockUISpinner-CYOs6fVk.js';
import { n as d, t as f } from './silentRequest-DpZYktsX.js';
import { n as p, t as m } from './AppLogger-C-6zMpdQ.js';
var h, g, _;
function v() {
  return (v = e(() => {
    (c(),
      (h = o()),
      r(),
      n(),
      f(),
      l(),
      p(),
      (g = i()),
      (_ = ({ action: e, redirectTo: n, lifecycle: r }) => {
        let { accounts: i, instance: o } = s(),
          c = (0, h.useRef)(!1),
          [l, f] = (0, h.useState)(),
          p = e.type,
          _ = e.applicationType,
          v = e.type === `copy` ? e.sourceId : void 0;
        return (
          (0, h.useEffect)(() => {
            if (
              (!c.current &&
                (r === `lock-on-cleanup` || i.length > 0) &&
                (p === `create` || v !== void 0) &&
                (async () => {
                  r === `wait-for-account` && (c.current = !0);
                  try {
                    let e = new t(),
                      n = await o.acquireTokenSilent(d(i[0]));
                    if ((e.setAuthToken(n.accessToken), p === `copy`)) {
                      if (v === void 0) return;
                      let t = await e.copyApplication(v, {
                        applicationType: _,
                      });
                      f(t.referenceId);
                    } else {
                      let t = await e.createApplication({ applicationType: _ });
                      f(t.referenceId);
                    }
                  } catch (e) {
                    (r === `wait-for-account` && (c.current = !1),
                      m.error(
                        p === `copy`
                          ? `Failed to copy application`
                          : `Failed to create application`,
                        e,
                      ));
                  }
                })(),
              r === `lock-on-cleanup`)
            )
              return () => {
                c.current = !0;
              };
          }, [i, p, l, _, o, r, v]),
          l
            ? (0, g.jsx)(a, { to: n(l) })
            : (0, g.jsx)(u, {
                children: (0, g.jsx)(`p`, { children: `Loading...` }),
              })
        );
      }));
    try {
      ((_.displayName = `ApplicationSubmission`),
        (_.__docgenInfo = {
          description: `Creates or copies an application, then sends the user to its form.`,
          displayName: `ApplicationSubmission`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/common/ApplicationSubmission.tsx`,
          methods: [],
          props: {
            action: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/ApplicationSubmission.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `action`,
              required: !0,
              tags: {},
              type: { name: `ApplicationAction` },
            },
            redirectTo: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/ApplicationSubmission.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `redirectTo`,
              required: !0,
              tags: {},
              type: { name: `(applicationId: string) => string` },
            },
            lifecycle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/common/ApplicationSubmission.tsx`,
                  name: `TypeLiteral`,
                },
              ],
              description: ``,
              name: `lifecycle`,
              required: !0,
              tags: {},
              type: {
                name: `enum`,
                raw: `"wait-for-account" | "lock-on-cleanup"`,
                value: [
                  { value: `"wait-for-account"` },
                  { value: `"lock-on-cleanup"` },
                ],
              },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { v as n, _ as t };
