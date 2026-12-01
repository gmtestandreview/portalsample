'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t, y as n } from './react-runtime-CRRwjgl8.js';
import { g as r, h as i } from './ui-CQTUr4_P.js';
import { n as a, t as o } from './PrimaryButton-CmBKod6n.js';
var s, c, l;
function u() {
  return (u = e(() => {
    ((s = n()),
      r(),
      a(),
      (c = t()),
      (l = (e) => {
        let { showModal: t, onCancelModal: n, modalBody: r, modalTitle: a } = e,
          l = (0, s.useId)();
        return (0, c.jsxs)(i, {
          size: `lg`,
          show: t,
          'aria-labelledby': l,
          tabIndex: -1,
          onHide: n,
          children: [
            (0, c.jsx)(i.Header, {
              closeButton: !0,
              children: (0, c.jsx)(i.Title, { id: l, as: `h3`, children: a }),
            }),
            (0, c.jsx)(i.Body, { children: r }),
            (0, c.jsx)(i.Footer, {
              className: `justify-content-end`,
              children: (0, c.jsx)(o, {
                'data-testid': `close-button`,
                onClick: n,
                children: `Close`,
              }),
            }),
          ],
        });
      }));
    try {
      ((l.displayName = `ContentModal`),
        (l.__docgenInfo = {
          description: `Displays supplied content in a modal with a primary action.`,
          displayName: `ContentModal`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
          methods: [],
          props: {
            showModal: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
                  name: `ContentModalProps`,
                },
              ],
              description: ``,
              name: `showModal`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
                name: `ContentModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            onCancelModal: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
                  name: `ContentModalProps`,
                },
              ],
              description: ``,
              name: `onCancelModal`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
                name: `ContentModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            modalBody: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
                  name: `ContentModalProps`,
                },
              ],
              description: ``,
              name: `modalBody`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
                name: `ContentModalProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `ReactElement<unknown, string | JSXElementConstructor<any>>`,
              },
            },
            modalTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
                  name: `ContentModalProps`,
                },
              ],
              description: ``,
              name: `modalTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ContentModal/index.tsx`,
                name: `ContentModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { u as n, l as t };
