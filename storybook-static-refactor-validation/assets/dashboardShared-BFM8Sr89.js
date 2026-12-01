'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { D as n, E as r, O as i, c as a, k as o, s } from './ui-CQTUr4_P.js';
import { n as c, t as l } from './NotificationMessage-D8zfEK7Q.js';
import {
  l as u,
  n as d,
  o as f,
  r as p,
  s as m,
} from './notification-Cmv39Nl4.js';
var h, g, _, v, y;
function b() {
  return (b = e(() => {
    (o(),
      a(),
      n(),
      u(),
      c(),
      (h = t()),
      (g = (e) =>
        (0, h.jsx)(h.Fragment, {
          children:
            e &&
            (0, h.jsx)(r, {
              children: (0, h.jsx)(s, {
                children: (0, h.jsx)(i, { children: e }),
              }),
            }),
        })),
      (_ = () => {
        let e = m();
        return e
          ? (0, h.jsx)(l, {
              id: `notif-message-1`,
              canClose: !0,
              onClose: p,
              ...e,
            })
          : null;
      }),
      (v = () => {
        let e = f();
        return e
          ? (0, h.jsx)(l, {
              id: `notif-info-message-2`,
              canClose: !0,
              onClose: d,
              ...e,
            })
          : null;
      }),
      (y = () => {
        document
          .getElementById(`dash-type-title`)
          ?.scrollIntoView({ behavior: `smooth`, block: `start` });
      }));
    try {
      ((g.displayName = `showDashboardMessage`),
        (g.__docgenInfo = {
          description: ``,
          displayName: `showDashboardMessage`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/dashboard/dashboardShared.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
export { g as a, _ as i, b as n, v as r, y as t };
