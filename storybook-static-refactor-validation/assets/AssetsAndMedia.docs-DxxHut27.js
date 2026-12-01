'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { b as n, m as r } from './blocks-L7k6zN4Q.js';
import { i, r as a } from './react-B9xLkbvg.js';
import { n as o, t as s } from './GovCrest-BlMqwcda.js';
import { n as c, t as l } from './DI_CoatOfArms-BL3GtDpR.js';
import { n as u, t as d } from './Stepper-D68WAvHd.js';
function f(e) {
  let t = {
    code: `code`,
    h1: `h1`,
    h2: `h2`,
    li: `li`,
    p: `p`,
    strong: `strong`,
    table: `table`,
    tbody: `tbody`,
    td: `td`,
    th: `th`,
    thead: `thead`,
    tr: `tr`,
    ul: `ul`,
    ...i(),
    ...e.components,
  };
  return (0, m.jsxs)(m.Fragment, {
    children: [
      (0, m.jsx)(r, { title: `Migration/Assets and Media` }),
      `
`,
      (0, m.jsx)(t.h1, {
        id: `assets-and-media`,
        children: `Assets and Media`,
      }),
      `
`,
      (0, m.jsx)(t.p, {
        children: (0, m.jsx)(t.strong, {
          children: `Brand assets, fonts, CSS media surfaces, and worker assets used by the
portal.`,
        }),
      }),
      `
`,
      (0, m.jsx)(t.h2, { id: `svg-assets`, children: `SVG Assets` }),
      `
`,
      (0, m.jsxs)(t.table, {
        children: [
          (0, m.jsx)(t.thead, {
            children: (0, m.jsxs)(t.tr, {
              children: [
                (0, m.jsx)(t.th, { children: `File` }),
                (0, m.jsx)(t.th, { children: `Purpose` }),
              ],
            }),
          }),
          (0, m.jsxs)(t.tbody, {
            children: [
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, { children: `GovCrest.svg` }),
                  }),
                  (0, m.jsx)(t.td, { children: `Government crest asset` }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `DI_CoatOfArms.svg`,
                    }),
                  }),
                  (0, m.jsx)(t.td, {
                    children: `Departmental coat of arms asset`,
                  }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, { children: `Stepper.svg` }),
                  }),
                  (0, m.jsx)(t.td, {
                    children: `Step navigation visual asset`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      `
`,
      (0, m.jsxs)(`div`, {
        style: {
          display: `grid`,
          gap: `1rem`,
          gridTemplateColumns: `repeat(auto-fit, minmax(180px, 1fr))`,
          alignItems: `center`,
        },
        children: [
          (0, m.jsx)(`div`, {
            children: (0, m.jsx)(`img`, {
              alt: `Government crest asset`,
              src: s,
              style: { maxWidth: `100%`, maxHeight: 120 },
            }),
          }),
          (0, m.jsx)(`div`, {
            children: (0, m.jsx)(`img`, {
              alt: `Departmental coat of arms asset`,
              src: l,
              style: { maxWidth: `100%`, maxHeight: 120 },
            }),
          }),
          (0, m.jsx)(`div`, {
            children: (0, m.jsx)(`img`, {
              alt: `Stepper asset`,
              src: d,
              style: { maxWidth: `100%`, maxHeight: 120 },
            }),
          }),
        ],
      }),
      `
`,
      (0, m.jsx)(t.h2, {
        id: `font-and-css-assets`,
        children: `Font and CSS Assets`,
      }),
      `
`,
      (0, m.jsxs)(t.table, {
        children: [
          (0, m.jsx)(t.thead, {
            children: (0, m.jsxs)(t.tr, {
              children: [
                (0, m.jsx)(t.th, { children: `File` }),
                (0, m.jsx)(t.th, { children: `Purpose` }),
              ],
            }),
          }),
          (0, m.jsxs)(t.tbody, {
            children: [
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `fonts/PublicSans-Regular.ttf`,
                    }),
                  }),
                  (0, m.jsx)(t.td, { children: `Primary regular text face` }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `fonts/PublicSans-Bold.ttf`,
                    }),
                  }),
                  (0, m.jsx)(t.td, { children: `Primary bold text face` }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `fonts/nmi-iconfonts.woff`,
                    }),
                  }),
                  (0, m.jsx)(t.td, { children: `Icon font payload` }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `fonts/fonts.css`,
                    }),
                  }),
                  (0, m.jsx)(t.td, {
                    children: `Public Sans font-face declarations`,
                  }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `fonts/nmi-iconfonts.css`,
                    }),
                  }),
                  (0, m.jsx)(t.td, {
                    children: `Icon font class declarations`,
                  }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `static/css/styles/index.scss`,
                    }),
                  }),
                  (0, m.jsx)(t.td, { children: `SCSS entry point` }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `static/css/styles/media-print.scss`,
                    }),
                  }),
                  (0, m.jsx)(t.td, { children: `Print media styling` }),
                ],
              }),
            ],
          }),
        ],
      }),
      `
`,
      (0, m.jsx)(`div`, {
        style: { fontFamily: `Public Sans, sans-serif`, fontSize: 20 },
        children: (0, m.jsx)(t.p, {
          children: `Public Sans sample for migration verification`,
        }),
      }),
      `
`,
      (0, m.jsx)(t.h2, {
        id: `storybook-and-worker-assets`,
        children: `Storybook and Worker Assets`,
      }),
      `
`,
      (0, m.jsxs)(t.table, {
        children: [
          (0, m.jsx)(t.thead, {
            children: (0, m.jsxs)(t.tr, {
              children: [
                (0, m.jsx)(t.th, { children: `File` }),
                (0, m.jsx)(t.th, { children: `Purpose` }),
              ],
            }),
          }),
          (0, m.jsxs)(t.tbody, {
            children: [
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `public/mockServiceWorker.js`,
                    }),
                  }),
                  (0, m.jsx)(t.td, {
                    children: `MSW worker served by Storybook for API interception`,
                  }),
                ],
              }),
              (0, m.jsxs)(t.tr, {
                children: [
                  (0, m.jsx)(t.td, {
                    children: (0, m.jsx)(t.code, {
                      children: `.storybook/msw-handlers.ts`,
                    }),
                  }),
                  (0, m.jsx)(t.td, {
                    children: `Default Storybook request handlers`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      `
`,
      (0, m.jsx)(t.h2, { id: `migration-notes`, children: `Migration Notes` }),
      `
`,
      (0, m.jsxs)(t.ul, {
        children: [
          `
`,
          (0, m.jsx)(t.li, {
            children: `Asset fidelity is part of migration acceptance, especially fonts and icon
classes.`,
          }),
          `
`,
          (0, m.jsxs)(t.li, {
            children: [
              (0, m.jsx)(t.code, { children: `media-print.scss` }),
              ` must stay visible in planning even if the new stack handles
print differently.`,
            ],
          }),
          `
`,
          (0, m.jsx)(t.li, {
            children: `MSW assets matter because route and component stories depend on a stable
offline API layer.`,
          }),
          `
`,
        ],
      }),
    ],
  });
}
function p(e = {}) {
  let { wrapper: t } = { ...i(), ...e.components };
  return t ? (0, m.jsx)(t, { ...e, children: (0, m.jsx)(f, { ...e }) }) : f(e);
}
var m;
function h() {
  return (h = e(() => {
    ((m = t()), a(), n(), o(), c(), u());
  }))();
}
h();
export { p as default };
