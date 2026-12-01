'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { F as t, L as n, M as r, n as i, r as a } from './iframe-CffCyD2k.js';
import { g as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './StatusPill-BOqJI86G.js';
import { n as l, t as u } from './QuoteStatusPill-CeyCKsOe.js';
var d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (i(),
      s(),
      l(),
      n(),
      (d = o()),
      ({ expect: f, within: p } = __STORYBOOK_MODULE_TEST__),
      (m = a.meta({
        title: `Components/Pill`,
        component: c,
        parameters: { layout: `centered` },
      })),
      (h = m.story({
        args: { status: r.QuoteAvailable },
        parameters: {
          docs: {
            source: {
              code: `<div className='d-flex gap-3 flex-wrap'>
  <StatusPill status={DashboardItemStatus.QuoteDrafted} />
  <StatusPill status={DashboardItemStatus.QuoteAvailable} />
  <StatusPill status={DashboardItemStatus.QuoteAccepted} />
  <StatusPill status={DashboardItemStatus.ReportIssued} />
  <StatusPill status={DashboardItemStatus.QuoteExpired} />
</div>`,
            },
          },
        },
        render: () =>
          (0, d.jsxs)(`div`, {
            className: `d-flex gap-3 flex-wrap`,
            children: [
              (0, d.jsx)(c, { status: r.QuoteDrafted }),
              (0, d.jsx)(c, { status: r.QuoteAvailable }),
              (0, d.jsx)(c, { status: r.QuoteAccepted }),
              (0, d.jsx)(c, { status: r.ReportIssued }),
              (0, d.jsx)(c, { status: r.QuoteExpired }),
            ],
          }),
        play: async ({ canvasElement: e }) => {
          let t = p(e);
          await f(await t.findByText(`Quote offer is available`)).toBeVisible();
          let n = await t.findByText(`Quote offer is accepted`);
          await f(n).toBeVisible();
        },
      })),
      (g = m.story({
        args: { status: r.QuoteAvailable },
        render: () =>
          (0, d.jsxs)(`div`, {
            className: `d-flex gap-3 flex-wrap`,
            children: [
              (0, d.jsx)(u, { status: t.QuoteAvailable }),
              (0, d.jsx)(u, { status: t.QuoteAccepted }),
              (0, d.jsx)(u, { status: t.ReportIssued }),
              (0, d.jsx)(u, { status: t.QuoteDeclined }),
            ],
          }),
      })),
      (_ = [`DashboardStatuses`, `QuoteStatuses`]),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: DashboardItemStatus.QuoteAvailable
  },
  parameters: {
    docs: {
      source: {
        code: \`<div className='d-flex gap-3 flex-wrap'>
  <StatusPill status={DashboardItemStatus.QuoteDrafted} />
  <StatusPill status={DashboardItemStatus.QuoteAvailable} />
  <StatusPill status={DashboardItemStatus.QuoteAccepted} />
  <StatusPill status={DashboardItemStatus.ReportIssued} />
  <StatusPill status={DashboardItemStatus.QuoteExpired} />
</div>\`
      }
    }
  },
  render: () => <div className='d-flex gap-3 flex-wrap'>\r
      <StatusPill status={DashboardItemStatus.QuoteDrafted} />\r
      <StatusPill status={DashboardItemStatus.QuoteAvailable} />\r
      <StatusPill status={DashboardItemStatus.QuoteAccepted} />\r
      <StatusPill status={DashboardItemStatus.ReportIssued} />\r
      <StatusPill status={DashboardItemStatus.QuoteExpired} />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText('Quote offer is available')).toBeVisible();
    const quoteAcceptedBadge = await canvas.findByText('Quote offer is accepted');
    await expect(quoteAcceptedBadge).toBeVisible();
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }),
      (g.input.parameters = {
        ...g.input.parameters,
        docs: {
          ...g.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: DashboardItemStatus.QuoteAvailable
  },
  render: () => <div className='d-flex gap-3 flex-wrap'>\r
      <QuoteStatusPill status={QuoteStatus.QuoteAvailable} />\r
      <QuoteStatusPill status={QuoteStatus.QuoteAccepted} />\r
      <QuoteStatusPill status={QuoteStatus.ReportIssued} />\r
      <QuoteStatusPill status={QuoteStatus.QuoteDeclined} />\r
    </div>
})`,
            ...g.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
v();
export { h as DashboardStatuses, g as QuoteStatuses, _ as __namedExportsOrder };
