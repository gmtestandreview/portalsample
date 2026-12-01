'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  A as t,
  a as n,
  j as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './NMIContactDetails-DDzAs4ye.js';
import { n as u, t as d } from './reportDetails-D7i5AYZO.js';
var f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (i(),
      u(),
      c(),
      n(),
      t(),
      (f = s()),
      (p = a.meta({
        title: `Routes/MeasurementReport`,
        component: d,
        decorators: [o],
        parameters: { layout: `padded` },
      })),
      (m = p.story({
        args: { reportData: r, fileError: !1 },
        render: () =>
          (0, f.jsxs)(f.Fragment, {
            children: [
              (0, f.jsx)(d, { reportData: r, fileError: !1 }),
              (0, f.jsx)(l, {
                heading: `Contact your NMI test officer if you have any questions about the report outcomes.`,
                quotationData: r,
              }),
            ],
          }),
      })),
      (h = p.story({
        args: { reportData: r, fileError: !0 },
        render: (e) =>
          (0, f.jsxs)(f.Fragment, {
            children: [
              (0, f.jsx)(d, { ...e }),
              (0, f.jsx)(l, {
                heading: `Contact your NMI test officer if you have any questions about the report outcomes.`,
                quotationData: e.reportData,
              }),
            ],
          }),
      })),
      (g = [`ReportView`, `FileError`]),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    reportData: requestForQuoteDetailsFixture,
    fileError: false
  },
  render: () => <>\r
      <ReportDetails reportData={requestForQuoteDetailsFixture} fileError={false} />\r
      <NMIContactDetails heading='Contact your NMI test officer if you have any questions about the report outcomes.' quotationData={requestForQuoteDetailsFixture} />\r
    </>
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
    reportData: requestForQuoteDetailsFixture,
    fileError: true
  },
  render: args => <>\r
      <ReportDetails {...args} />\r
      <NMIContactDetails heading='Contact your NMI test officer if you have any questions about the report outcomes.' quotationData={args.reportData} />\r
    </>
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
_();
export { h as FileError, m as ReportView, g as __namedExportsOrder };
