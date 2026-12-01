'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t } from './react-runtime-CRRwjgl8.js';
import { M as n, N as r, g as i, h as a } from './ui-CQTUr4_P.js';
import { n as o, t as s } from './PrimaryButton-CmBKod6n.js';
var c, l;
function u() {
  return (u = e(() => {
    (i(),
      r(),
      o(),
      (c = t()),
      (l = (e) => {
        let {
          isOpen: t,
          closeModal: r,
          onModalYes: i,
          onModalNo: o,
          titleText: l,
          bodyText: u,
          noButtonTitle: d,
          yesButtonTitle: f,
        } = e;
        return (0, c.jsxs)(a, {
          size: `lg`,
          show: t,
          'aria-labelledby': `modal-confirmation`,
          tabIndex: -1,
          onHide: o,
          backdrop: `static`,
          keyboard: !1,
          'data-testid': `prompt-confirmation-modal`,
          children: [
            (0, c.jsx)(a.Header, {
              children: (0, c.jsx)(a.Title, {
                id: `modal-confirmation`,
                as: `h3`,
                children: l,
              }),
            }),
            (0, c.jsx)(a.Body, {
              children: (0, c.jsx)(`div`, { children: u }),
            }),
            (0, c.jsx)(a.Footer, {
              children: (0, c.jsxs)(`div`, {
                className: `mt-5 d-grid w-100 gap-3 d-md-flex justify-content-md-between`,
                children: [
                  (0, c.jsxs)(n, {
                    variant: `tertiary`,
                    'data-testid': `prompt-no-button`,
                    onClick: () => {
                      (r(), o());
                    },
                    className: `me-md-auto order-2 order-md-0`,
                    children: [
                      (0, c.jsx)(`i`, {
                        className: `icon-close me-1`,
                        'aria-hidden': `true`,
                      }),
                      d,
                    ],
                  }),
                  (0, c.jsx)(s, {
                    'data-testid': `prompt-yes-button`,
                    onClick: (e) => {
                      (r(), i(e));
                    },
                    className: `ms-md-auto`,
                    children: f,
                  }),
                ],
              }),
            }),
          ],
        });
      }));
    try {
      ((l.displayName = `ConfirmationModal`),
        (l.__docgenInfo = {
          description: ``,
          displayName: `ConfirmationModal`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
          methods: [],
          props: {
            isOpen: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                  name: `ConfirmationModalProps`,
                },
              ],
              description: ``,
              name: `isOpen`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                name: `ConfirmationModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `boolean` },
            },
            closeModal: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                  name: `ConfirmationModalProps`,
                },
              ],
              description: ``,
              name: `closeModal`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                name: `ConfirmationModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            onModalYes: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                  name: `ConfirmationModalProps`,
                },
              ],
              description: ``,
              name: `onModalYes`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                name: `ConfirmationModalProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `(e: React.MouseEvent<HTMLButtonElement>) => void`,
              },
            },
            onModalNo: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                  name: `ConfirmationModalProps`,
                },
              ],
              description: ``,
              name: `onModalNo`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                name: `ConfirmationModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `() => void` },
            },
            titleText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                  name: `ConfirmationModalProps`,
                },
              ],
              description: ``,
              name: `titleText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                name: `ConfirmationModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            bodyText: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                  name: `ConfirmationModalProps`,
                },
              ],
              description: ``,
              name: `bodyText`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                name: `ConfirmationModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `any` },
            },
            noButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                  name: `ConfirmationModalProps`,
                },
              ],
              description: ``,
              name: `noButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                name: `ConfirmationModalProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            yesButtonTitle: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                  name: `ConfirmationModalProps`,
                },
              ],
              description: ``,
              name: `yesButtonTitle`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/modals/ConfirmationModal/index.tsx`,
                name: `ConfirmationModalProps`,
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
