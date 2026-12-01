'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { O as n, c as r, k as i, s as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './BlockUISpinner-CYOs6fVk.js';
var c, l;
function u() {
  return (u = e(() => {
    (i(),
      r(),
      o(),
      (c = t()),
      (l = ({ children: e, isDataLoading: t, isModalOpen: r }) =>
        (0, c.jsx)(a, {
          className: `mb-4`,
          children: (0, c.jsx)(n, {
            inert: r,
            'aria-busy': !r && t,
            'aria-live': r ? void 0 : `polite`,
            children:
              !r && t
                ? (0, c.jsx)(s, {
                    partial: !0,
                    children: (0, c.jsx)(`p`, { children: `Loading data...` }),
                  })
                : e,
          }),
        })));
    try {
      ((l.displayName = `ModalAwareLoadingRegion`),
        (l.__docgenInfo = {
          description: ``,
          displayName: `ModalAwareLoadingRegion`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Utilities/ModalAwareLoadingRegion.tsx`,
          methods: [],
          props: {
            isDataLoading: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ModalAwareLoadingRegion.tsx`,
                  name: `ModalAwareLoadingRegionProps`,
                },
              ],
              description: ``,
              name: `isDataLoading`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ModalAwareLoadingRegion.tsx`,
                name: `ModalAwareLoadingRegionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            isModalOpen: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Utilities/ModalAwareLoadingRegion.tsx`,
                  name: `ModalAwareLoadingRegionProps`,
                },
              ],
              description: ``,
              name: `isModalOpen`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Utilities/ModalAwareLoadingRegion.tsx`,
                name: `ModalAwareLoadingRegionProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { u as n, l as t };
