'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  I as t,
  L as n,
  a as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { n as s, t as c } from './reportList-DyelqtpL.js';
var l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (i(),
      n(),
      r(),
      s(),
      ({ within: l, expect: u, fn: d } = __STORYBOOK_MODULE_TEST__),
      (f = {
        currentPage: 1,
        totalPages: 1,
        pageSize: 10,
        totalCount: 2,
        items: [
          {
            tmasTcReportName: `RPT-1001`,
            tmasTcReportDate: new Date(`2024-02-15T00:00:00`),
            tmasMeasurementReportCertificateRequired: `Calibration certificate`,
            tmasMeasurementCategoryName: `Mass`,
            tmasStatus: t.Issued,
            tmasTcQuoteName: `QR-1001`,
            tmasPortalRequestId: `P-1001`,
          },
          {
            tmasTcReportName: `RPT-1002`,
            tmasTcReportDate: new Date(`2023-11-02T00:00:00`),
            tmasMeasurementReportCertificateRequired: `Test report`,
            tmasMeasurementCategoryName: `Volume`,
            tmasStatus: t.Withdrawn,
            tmasTcQuoteName: `QR-1002`,
            tmasPortalRequestId: `P-1002`,
          },
        ],
      }),
      (p = a.meta({
        title: `Routes/MeasurementReport/ReportList`,
        component: c,
        decorators: [o],
        parameters: {
          layout: `fullscreen`,
          portal: { initialEntries: [`/instrument-reports/INS-1`] },
        },
        args: { pagedListArtefactData: f, setCurrentPage: d() },
      })),
      (m = p.story({
        play: async ({ canvasElement: e }) => {
          let t = l(e);
          (await u(t.getByTestId(`instReports-table`)).toBeVisible(),
            await u(t.getByText(`RPT-1001`)).toBeVisible(),
            await u(t.getByRole(`link`, { name: `View report` })).toBeVisible(),
            await u(
              t.getAllByRole(`link`, { name: /request recalibration/i }),
            ).toHaveLength(2));
        },
      })),
      (h = p.story({
        args: {
          pagedListArtefactData: {
            currentPage: 1,
            totalPages: 1,
            pageSize: 10,
            totalCount: 1,
            items: [
              {
                tmasTcReportName: `RPT-1002`,
                tmasTcReportDate: new Date(`2023-11-02T00:00:00`),
                tmasMeasurementReportCertificateRequired: `Test report`,
                tmasMeasurementCategoryName: `Volume`,
                tmasStatus: t.Withdrawn,
                tmasTcQuoteName: `QR-1002`,
                tmasPortalRequestId: `P-1002`,
              },
            ],
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = l(e);
          (await u(t.getByText(`RPT-1002`)).toBeVisible(),
            await u(t.queryByRole(`link`, { name: `View report` })).toBeNull());
        },
      })),
      (g = [`Populated`, `WithdrawnHidesView`]),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('instReports-table')).toBeVisible();
    await expect(canvas.getByText('RPT-1001')).toBeVisible();
    // Issued report exposes a View report link…
    await expect(canvas.getByRole('link', {
      name: 'View report'
    })).toBeVisible();
    // …and every row offers recalibration.
    await expect(canvas.getAllByRole('link', {
      name: /request recalibration/i
    })).toHaveLength(2);
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    pagedListArtefactData: {
      currentPage: 1,
      totalPages: 1,
      pageSize: 10,
      totalCount: 1,
      items: [{
        tmasTcReportName: 'RPT-1002',
        tmasTcReportDate: new Date('2023-11-02T00:00:00'),
        tmasMeasurementReportCertificateRequired: 'Test report',
        tmasMeasurementCategoryName: 'Volume',
        tmasStatus: ReportStatus.Withdrawn,
        tmasTcQuoteName: 'QR-1002',
        tmasPortalRequestId: 'P-1002'
      }]
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('RPT-1002')).toBeVisible();
    await expect(canvas.queryByRole('link', {
      name: 'View report'
    })).toBeNull();
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
_();
export { m as Populated, h as WithdrawnHidesView, g as __namedExportsOrder };
