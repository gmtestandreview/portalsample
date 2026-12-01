'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  L as t,
  M as n,
  a as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './instrumentItem-CR6jInis.js';
var u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (i(),
      c(),
      t(),
      r(),
      (u = s()),
      ({ expect: d, userEvent: f, within: p } = __STORYBOOK_MODULE_TEST__),
      (m = {
        referenceId: `RFQ-2023-009012`,
        status: n.ReportIssued,
        requestedFor: `Storybook Organisation`,
        lastUpdated: new Date(`2023-11-28`),
        requestForQuote: {
          id: 3,
          manufacturer: `Mettler Toledo`,
          model: `XPE205`,
          serialNumber: `B123456789`,
          measurementCategory: `Mass`,
          artefactType: `Analytical Balance`,
          requestSubmitted: new Date(`2023-09-01`),
          contactDetails: {
            firstName: `Taylor`,
            lastName: `Nguyen`,
            email: `taylor.nguyen@example.com`,
            businessPhone: `02 1234 5678`,
          },
          hideFromDashboard: !1,
        },
        quote: {
          quotationId: `Q-2023-007777`,
          artefactName: `Mettler Toledo XPE205 Analytical Balance`,
          dateRequired: new Date(`2023-09-15`),
          offerDate: new Date(`2023-09-10`),
          validUntil: new Date(`2023-11-10`),
          nmiContactDetails: {
            firstName: `NMI`,
            lastName: `Officer`,
            email: `nmi@industry.gov.au`,
            businessPhone: `02 6213 6800`,
          },
        },
        report: {
          reportId: `NMI/T/C/12345`,
          invoiceNumber: `INV-2023-009012`,
          dateRequired: new Date(`2023-09-15`),
          dateReceived: new Date(`2023-09-16`),
          dateIssued: new Date(`2023-11-25`),
          targetReportDate: new Date(`2023-11-28`),
          returnMethod: `Courier`,
          dateDispatched: new Date(`2023-11-28`),
          carrier: `TNT`,
          consignmentNote: `CON123456789`,
        },
        artefact: {
          tmasArtefactName: `Mettler Toledo XPE205`,
          tmasTcReportName: `RPT-2023-12345`,
          tmasTcReportDate: new Date(`2023-11-25`),
          tmasMeasurementReportCertificateRequired: `Measurement report only`,
          tmasMeasurementCategoryName: `Mass`,
          tmasStatus: `Report issued`,
        },
      }),
      (h = (e) =>
        (0, u.jsx)(`ul`, {
          style: { listStyle: `none`, padding: 0, margin: 0 },
          children: (0, u.jsx)(e, {}),
        })),
      (g = a.meta({
        title: `Dashboard/InstrumentItem`,
        component: l,
        decorators: [o, h],
        parameters: { layout: `padded` },
      })),
      (_ = g.story({
        args: { request: m },
        play: async ({ canvasElement: e }) => {
          let t = await p(e).findByTestId(`instReports-table`);
          await d(t).toBeVisible();
          let n = p(t).getAllByText(`RPT-2023-12345`)[0];
          await d(n).toBeVisible();
        },
      })),
      (v = g.story({
        args: { request: m },
        play: async ({ canvasElement: e }) => {
          let t = p(e),
            n = f.setup(),
            r = t.getByText(`Details`);
          (await d(r).toHaveTextContent(`Details`), await n.click(r));
          let i = await t.findAllByText(/mettler toledo/i);
          await d(i[0]).toBeVisible();
        },
      })),
      (y = [`ReportsTab`, `DetailsTab`]),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    request: instrumentFixture
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // Default tab is 'reports' — report table is rendered
    const reportsTable = await canvas.findByTestId('instReports-table');
    await expect(reportsTable).toBeVisible();

    // Report name appears in multiple cells — scope within the table
    const reportName = within(reportsTable).getAllByText('RPT-2023-12345')[0];
    await expect(reportName).toBeVisible();
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }),
      (v.input.parameters = {
        ...v.input.parameters,
        docs: {
          ...v.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    request: instrumentFixture
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    // Click the Details tab — react-bootstrap Tab.Container may not expose
    // role='tab' in jsdom; find by visible text instead.
    const detailsTab = canvas.getByText('Details');
    await expect(detailsTab).toHaveTextContent('Details');
    await user.click(detailsTab);
    // Details tab shows requestForQuote data — manufacturer appears in heading
    // and manufacturer row; take the first match (card heading)
    const manufacturers = await canvas.findAllByText(/mettler toledo/i);
    await expect(manufacturers[0]).toBeVisible();
  }
})`,
            ...v.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
b();
export { v as DetailsTab, _ as ReportsTab, y as __namedExportsOrder };
