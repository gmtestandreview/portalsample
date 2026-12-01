'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import { n as o, t as s } from './ContactLink-DcaB_pQf.js';
import { n as c, t as l } from './skipLinks-xVaO2dHE.js';
import { n as u, t as d } from './backToTopButton-DsYvw7Ro.js';
import { n as f, t as p } from './ViewPdfButton-DSom7JFx.js';
var m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (n(),
      o(),
      c(),
      u(),
      f(),
      t(),
      (m = a()),
      ({ fn: h } = __STORYBOOK_MODULE_TEST__),
      (g = r.meta({
        title: `Components/Utilities`,
        component: s,
        decorators: [i],
        parameters: { layout: `padded` },
      })),
      (_ = g.story({ render: () => (0, m.jsx)(s, {}) })),
      (v = g.story({
        render: () =>
          (0, m.jsxs)(`div`, {
            style: { minHeight: 320 },
            children: [
              (0, m.jsx)(l, {}),
              (0, m.jsxs)(`main`, {
                id: `main`,
                className: `pt-5`,
                children: [
                  (0, m.jsx)(`h2`, { children: `Example page content` }),
                  (0, m.jsx)(`p`, {
                    children: `Skip links and back-to-top affordances used by the portal shell.`,
                  }),
                ],
              }),
              (0, m.jsx)(d, {}),
            ],
          }),
      })),
      (y = g.story({
        render: () =>
          (0, m.jsx)(`div`, {
            style: { minWidth: 360 },
            children: (0, m.jsx)(p, {
              text: `View quotation PDF`,
              fileSize: `1.4 MB`,
              isLoaded: !0,
              getPdf: h(),
              gaLabel: `Quotation PDF`,
            }),
          }),
      })),
      (b = g.story({
        render: () =>
          (0, m.jsx)(`div`, {
            style: { minWidth: 360 },
            children: (0, m.jsx)(p, {
              text: `View quotation PDF`,
              fileSize: `1.4 MB`,
              isLoaded: !1,
              getPdf: h(),
              gaLabel: `Quotation PDF`,
            }),
          }),
      })),
      (x = [
        `ContactActions`,
        `SkipAndTopNavigation`,
        `PdfActionLoaded`,
        `PdfActionLoading`,
      ]),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <ContactLink />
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
  render: () => <div style={{
    minHeight: 320
  }}>\r
      <SkipLinks />\r
      <main id='main' className='pt-5'>\r
        <h2>Example page content</h2>\r
        <p>Skip links and back-to-top affordances used by the portal shell.</p>\r
      </main>\r
      <BackToTopButton />\r
    </div>
})`,
            ...v.input.parameters?.docs?.source,
          },
        },
      }),
      (y.input.parameters = {
        ...y.input.parameters,
        docs: {
          ...y.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <div style={{
    minWidth: 360
  }}>\r
      <ViewPdfButton text='View quotation PDF' fileSize='1.4 MB' isLoaded getPdf={fn()} gaLabel='Quotation PDF' />\r
    </div>
})`,
            ...y.input.parameters?.docs?.source,
          },
        },
      }),
      (b.input.parameters = {
        ...b.input.parameters,
        docs: {
          ...b.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <div style={{
    minWidth: 360
  }}>\r
      <ViewPdfButton text='View quotation PDF' fileSize='1.4 MB' isLoaded={false} getPdf={fn()} gaLabel='Quotation PDF' />\r
    </div>
})`,
            ...b.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
S();
export {
  _ as ContactActions,
  y as PdfActionLoaded,
  b as PdfActionLoading,
  v as SkipAndTopNavigation,
  x as __namedExportsOrder,
};
