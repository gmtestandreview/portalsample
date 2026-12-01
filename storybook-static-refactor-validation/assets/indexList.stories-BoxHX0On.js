'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  G as t,
  a as n,
  ht as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import {
  c as s,
  g as c,
  p as l,
  t as u,
  y as d,
} from './react-runtime-CRRwjgl8.js';
import { _ as f, d as p, g as m, t as h } from './auth-D86Cnsxy.js';
import {
  D as g,
  E as _,
  O as v,
  c as y,
  k as b,
  s as x,
} from './ui-CQTUr4_P.js';
import { n as S, t as C } from './BlockUISpinner-CYOs6fVk.js';
import { n as w, t as T } from './Breadcrumb-BS4bgwKn.js';
import { n as E, t as D } from './useHtmlTitle-BpYmpedM.js';
import { n as O, t as k } from './useBodyClass-2A_FMJQt.js';
import { n as A, t as j } from './HeaderIntroText-DhTdJ8B-.js';
import { i as M, t as N } from './hooks-U-__0z3o.js';
import { f as P, p as F } from './helperFunctions-o35Al9dn.js';
import { n as I, t as L } from './silentRequest-DpZYktsX.js';
import { n as R, t as z } from './AppLogger-C-6zMpdQ.js';
import { n as B, t as V } from './reportList-DyelqtpL.js';
var H, U, W;
function G() {
  return (G = e(() => {
    ((H = d()),
      b(),
      y(),
      g(),
      f(),
      h(),
      s(),
      S(),
      D(),
      k(),
      N(),
      w(),
      A(),
      r(),
      L(),
      F(),
      R(),
      B(),
      (U = c()),
      (W = () => {
        let { id: e } = l(),
          { inProgress: n, accounts: r, instance: i } = p(),
          [a, o] = (0, H.useState)(!1),
          [s, c] = (0, H.useState)(!1),
          [d, f] = (0, H.useState)(),
          h = M(),
          [g, y] = (0, H.useState)(1),
          b = [
            { to: `/`, text: `Dashboard` },
            { to: ``, text: `Instrument/artefact reports` },
          ],
          S = h?.details?.organisationCRMGuid;
        return (
          (0, H.useEffect)(() => {
            let a = async (n) => {
              try {
                z.verbose(`MeasurementReport.getReportList`, { Id: e });
                let a = new t(),
                  o = await i.acquireTokenSilent(I(r[0]));
                a.setAuthToken(o.accessToken);
                let s =
                  await a.getDashboardInstrumentArtefactReportsByPortalIDAndArtefactName(
                    n,
                    e,
                    10,
                    g,
                  );
                f(s);
              } catch (t) {
                (P(),
                  o(!1),
                  z.error(`Failed to get Measurement report data`, t, {
                    Id: e,
                  }));
              }
            };
            (async () => {
              h?.details?.organisationCRMGuid &&
                n === m.None &&
                r.length > 0 &&
                (o(!0), await a(h.details.organisationCRMGuid), o(!1), c(!1));
            })();
          }, [h, S, r.length, n, s, r, i, e, g]),
          E(
            `Instrument/artefact reports - Testing and calibration service | NMI Services portal`,
          ),
          O(`reports`),
          (0, U.jsxs)(U.Fragment, {
            children: [
              a &&
                (0, U.jsx)(C, {
                  children: (0, U.jsx)(`p`, { children: `Loading...` }),
                }),
              (0, U.jsxs)(`div`, {
                'aria-busy': a,
                'aria-live': `polite`,
                children: [
                  (0, U.jsx)(_, {
                    fluid: !0,
                    className: `default-banner-background mb-5`,
                    children: (0, U.jsxs)(_, {
                      children: [
                        (0, U.jsx)(x, {
                          children: (0, U.jsx)(v, {
                            children: (0, U.jsx)(T, { breadcrumbs: b }),
                          }),
                        }),
                        (0, U.jsx)(x, {
                          className: `gs-wrapper-sm`,
                          children: (0, U.jsxs)(v, {
                            md: 12,
                            lg: 9,
                            children: [
                              (0, U.jsx)(`h1`, {
                                id: `page-title`,
                                tabIndex: -1,
                                className: `banner-title mb-2`,
                                children: e,
                              }),
                              (0, U.jsx)(j, {
                                children: (0, U.jsx)(`strong`, {
                                  children: `Testing and calibration service`,
                                }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, U.jsx)(_, {
                    children: (0, U.jsx)(U.Fragment, {
                      children:
                        d &&
                        (0, U.jsx)(V, {
                          pagedListArtefactData: d,
                          setCurrentPage: y,
                        }),
                    }),
                  }),
                  (0, U.jsx)(_, {
                    children: (0, U.jsx)(x, {
                      className: `mb-4`,
                      children: (0, U.jsx)(`div`, {
                        className: `mt-5 d-grid w-100 gap-3 d-md-flex justify-content-md-between`,
                        children: (0, U.jsxs)(u, {
                          'data-testid': `go-to-dashboard-button`,
                          to: `/dashboard`,
                          replace: !0,
                          className: `btn btn-tertiary order-2 order-md-0`,
                          children: [
                            (0, U.jsx)(`i`, {
                              className: `icon-back me-1`,
                              'aria-hidden': `true`,
                            }),
                            ` Back to dashboard`,
                          ],
                        }),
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
      ((W.displayName = `indexList`),
        (W.__docgenInfo = {
          description: `Displays measurement report records for an instrument.`,
          displayName: `indexList`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/routes/measurementReport/indexList.tsx`,
          methods: [],
          props: {},
          tags: {},
        }));
    } catch {}
  }))();
}
var K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (i(),
      n(),
      G(),
      ({ within: K, expect: q, waitFor: J } = __STORYBOOK_MODULE_TEST__),
      (Y = a.meta({
        title: `Routes/MeasurementReport/InstrumentReports`,
        component: W,
        decorators: [o],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            routePath: `/instrument-reports/:id`,
            initialEntries: [`/instrument-reports/INS-1`],
          },
        },
      })),
      (X = Y.story({
        play: async ({ canvasElement: e }) => {
          let t = K(e);
          (await q(
            t.getByRole(`heading`, { level: 1, name: `INS-1` }),
          ).toBeVisible(),
            await q(
              t.getByText(`Testing and calibration service`),
            ).toBeVisible(),
            await q(t.getByTestId(`go-to-dashboard-button`)).toBeVisible());
          let n = e.querySelector(`[aria-live="polite"]`);
          (await J(() => q(n).toHaveAttribute(`aria-busy`, `false`)),
            await q(t.getByTestId(`instReports-table`)).toBeVisible(),
            await q(t.getByText(`RPT-1001`)).toBeVisible());
        },
      })),
      (Z = [`Shell`]),
      (X.input.parameters = {
        ...X.input.parameters,
        docs: {
          ...X.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // The banner title renders the :id route param. It was empty in every story,
    // because the preview decorator used to mount everything under \`path: '*'\`.
    await expect(canvas.getByRole('heading', {
      level: 1,
      name: 'INS-1'
    })).toBeVisible();
    await expect(canvas.getByText('Testing and calibration service')).toBeVisible();
    await expect(canvas.getByTestId('go-to-dashboard-button')).toBeVisible();
    const reportRegion = canvasElement.querySelector('[aria-live="polite"]');
    await waitFor(() => expect(reportRegion).toHaveAttribute('aria-busy', 'false'));
    await expect(canvas.getByTestId('instReports-table')).toBeVisible();
    await expect(canvas.getByText('RPT-1001')).toBeVisible();
  }
})`,
            ...X.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
Q();
export { X as Shell, Z as __namedExportsOrder };
