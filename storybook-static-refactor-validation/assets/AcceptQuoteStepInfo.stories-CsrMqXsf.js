'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { n, t as r } from './AcceptQuoteStepInfo-Cax644mV.js';
var i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    (n(),
      (i = t()),
      (a = { title: `Routes/AcceptQuote/AcceptQuoteStepInfo`, component: r }),
      (o = (0, i.jsxs)(i.Fragment, {
        children: [
          (0, i.jsx)(`strong`, { children: `Important information` }),
          (0, i.jsx)(`p`, {
            children: `Review these details before continuing.`,
          }),
        ],
      })),
      (s = { args: { children: o, isLoading: !1, showInfo: !0 } }),
      (c = { args: { children: o, isLoading: !0, showInfo: !0 } }),
      (l = { args: { children: o, isLoading: !1, showInfo: !1 } }),
      (u = [`Default`, `Loading`, `HiddenForSummary`]),
      (s.parameters = {
        ...s.parameters,
        docs: {
          ...s.parameters?.docs,
          source: {
            originalSource: `{
  args: {
    children: infoContent,
    isLoading: false,
    showInfo: true
  }
}`,
            ...s.parameters?.docs?.source,
          },
        },
      }),
      (c.parameters = {
        ...c.parameters,
        docs: {
          ...c.parameters?.docs,
          source: {
            originalSource: `{
  args: {
    children: infoContent,
    isLoading: true,
    showInfo: true
  }
}`,
            ...c.parameters?.docs?.source,
          },
        },
      }),
      (l.parameters = {
        ...l.parameters,
        docs: {
          ...l.parameters?.docs,
          source: {
            originalSource: `{
  args: {
    children: infoContent,
    isLoading: false,
    showInfo: false
  }
}`,
            ...l.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
d();
export {
  s as Default,
  l as HiddenForSummary,
  c as Loading,
  u as __namedExportsOrder,
  a as default,
};
