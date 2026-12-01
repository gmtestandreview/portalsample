'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  a as t,
  at as n,
  ht as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { c as s, g as c, p as l, y as u } from './react-runtime-CRRwjgl8.js';
import { d, t as f } from './auth-D86Cnsxy.js';
import { n as p, t as m } from './BlockUISpinner-CYOs6fVk.js';
import { n as h, t as g } from './useBodyClass-2A_FMJQt.js';
import { i as _, t as v } from './hooks-U-__0z3o.js';
import { n as y, t as b } from './silentRequest-DpZYktsX.js';
import { n as x, t as S } from './AppLogger-C-6zMpdQ.js';
import { n as C, t as w } from './WizardStep-CvPlvJta.js';
import { n as T, t as E } from './RhfWizardForm-CUeGstKC.js';
import { n as D, t as O } from './requestForQuoteSummary-DFh5xwpI.js';
import { r as k, t as A } from './summaryProps-0w71C6w5.js';
function j() {
  return (j = e(() => {
    A();
  }))();
}
var M, N, P, F;
function I() {
  return (I = e(() => {
    ((M = u()),
      f(),
      s(),
      g(),
      T(),
      C(),
      j(),
      D(),
      v(),
      r(),
      b(),
      p(),
      x(),
      (N = c()),
      (P = `Testing and calibration service - Request for quote`),
      (F = ({ isSubmitted: e }) => {
        let { accounts: t, instance: r } = d(),
          { id: i } = l(),
          a = _();
        h(`summary`);
        let o = {
            locationOnCompletion: `/dashboard`,
            previousButtonTitle: `Back to dashboard`,
            canSaveDraft: !1,
            showSaveAndNextButton: !1,
            showGoToDashboardButton: !0,
            locationAfterExit: `/dashboard`,
          },
          s = (0, M.useRef)(!1),
          [c, u] = (0, M.useState)();
        (0, M.useEffect)(
          () => (
            s.current ||
              (async () => {
                try {
                  if (t.length > 0 && i !== void 0) {
                    let e = new n(),
                      a = await r.acquireTokenSilent(y(t[0]));
                    e.setAuthToken(a.accessToken);
                    let o = await e.getStepStatuses(i);
                    u(o);
                  }
                } catch (e) {
                  S.error(`Failed to retrieve step statuses`, e, { Id: i });
                }
              })(),
            () => {
              s.current = !0;
            }
          ),
          [t, i, r, s],
        );
        let f = a?.details;
        return c !== void 0 && i !== void 0 && f
          ? (0, N.jsx)(E, {
              ...o,
              children: (0, N.jsx)(w, {
                ...k(i, t, r, f, c, P),
                children: (0, N.jsx)(O, { name: ``, isSubmitted: !0 }),
              }),
            })
          : (0, N.jsx)(m, {
              children: (0, N.jsx)(`p`, { children: `Loading...` }),
            });
      }));
    try {
      ((F.displayName = `viewRequestForQuoteSummary`),
        (F.__docgenInfo = {
          description: `Loads and displays an existing request-for-quote summary.`,
          displayName: `viewRequestForQuoteSummary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/requestForQuote/viewRequestForQuoteSummary.tsx`,
          methods: [],
          props: {
            isSubmitted: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/types.ts`,
                  name: `SummaryProps`,
                },
              ],
              description: ``,
              name: `isSubmitted`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/types.ts`,
                name: `SummaryProps`,
              },
              required: !1,
              tags: {},
              type: { name: `boolean | undefined` },
            },
            name: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/types.ts`,
                  name: `SummaryProps`,
                },
              ],
              description: ``,
              name: `name`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/routes/requestForQuote/types.ts`,
                name: `SummaryProps`,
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
var L, R, z, B, V;
function H() {
  return (H = e(() => {
    (i(),
      t(),
      I(),
      ({ within: L, expect: R } = __STORYBOOK_MODULE_TEST__),
      (z = a.meta({
        title: `Routes/RequestForQuote/ViewRequestForQuoteSummary`,
        component: F,
        decorators: [o],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/request-for-quote/QR-1/view-summary`],
          },
        },
        args: { isSubmitted: !0 },
      })),
      (B = z.story({
        play: async ({ canvasElement: e }) => {
          let t = L(e);
          await R(t.getByText(`Loading...`)).toBeVisible();
        },
      })),
      (V = [`Loading`]),
      (B.input.parameters = {
        ...B.input.parameters,
        docs: {
          ...B.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Loading...')).toBeVisible();
  }
})`,
            ...B.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
H();
export { B as Loading, V as __namedExportsOrder };
