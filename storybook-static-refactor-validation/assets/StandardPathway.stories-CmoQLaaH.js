'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './StandardPathway-D9pH0bSZ.js';
var s, c, l, u;
function d() {
  return (d = e(() => {
    (n(),
      a(),
      t(),
      (s = r.meta({
        title: `Components/Tiles/StandardPathway`,
        component: o,
        decorators: [i],
        parameters: { layout: `centered` },
      })),
      (c = s.story({
        args: {
          type: `internal`,
          title: `Services we offer`,
          bodyText: `Browse the portal-supported service catalogue before starting a request.`,
          linkDescription: `Open service catalogue`,
          to: `/services-we-offer`,
        },
      })),
      (l = s.story({
        args: {
          type: `external`,
          title: `Give us your feedback`,
          bodyText: `Directs users to the external feedback survey used by the live portal.`,
          linkDescription: `Open feedback survey`,
          linkHref: `https://industry.au1.qualtrics.com/jfe/form/SV_9X41DIbsi8FvCQu`,
          target: `_blank`,
        },
      })),
      (u = [`InternalNavigation`, `ExternalNavigation`]),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    type: 'internal',
    title: 'Services we offer',
    bodyText: 'Browse the portal-supported service catalogue before starting a request.',
    linkDescription: 'Open service catalogue',
    to: '/services-we-offer'
  }
})`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }),
      (l.input.parameters = {
        ...l.input.parameters,
        docs: {
          ...l.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    type: 'external',
    title: 'Give us your feedback',
    bodyText: 'Directs users to the external feedback survey used by the live portal.',
    linkDescription: 'Open feedback survey',
    linkHref: 'https://industry.au1.qualtrics.com/jfe/form/SV_9X41DIbsi8FvCQu',
    target: '_blank'
  }
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
d();
export {
  l as ExternalNavigation,
  c as InternalNavigation,
  u as __namedExportsOrder,
};
