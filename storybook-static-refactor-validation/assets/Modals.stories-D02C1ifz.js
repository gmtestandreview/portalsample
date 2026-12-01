'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  H as t,
  a as n,
  d as r,
  f as i,
  ht as a,
  n as o,
  r as ee,
  s as te,
  u as ne,
} from './iframe-CffCyD2k.js';
import { g as s, y as re } from './react-runtime-CRRwjgl8.js';
import { M as c, N as ie } from './ui-CQTUr4_P.js';
import { l as ae, r as oe } from './notification-Cmv39Nl4.js';
import { n as se, t as ce } from './ConfirmationModal-C5NVuR9e.js';
import { n as le, t as l } from './enums-Xsx6qo-J.js';
import {
  i as ue,
  n as de,
  r as u,
  t as fe,
} from './RFQDeleteModal-BDPhRfuR.js';
var pe, d, f, p, m, me, h, g, _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (ae(),
      n(),
      (pe = s()),
      ({
        expect: d,
        userEvent: f,
        within: p,
        screen: m,
        waitFor: me,
      } = __STORYBOOK_MODULE_TEST__),
      (h = [
        {
          organisationId: 1,
          name: `ACME Corporation`,
          businessListName: `ACME Sydney Office`,
          businessOrTradingName: `ACME Corporation`,
          branchOrLocationName: `Sydney Office`,
          abn: `00000000001`,
          crmGuid: `guid-001`,
          streetAddress: {
            suburb: `Sydney`,
            state: `NSW`,
            postcode: `2000`,
            streetLine1: `1 George St`,
          },
        },
        {
          organisationId: 2,
          name: `ACME Corporation`,
          businessListName: `ACME Melbourne Branch`,
          businessOrTradingName: `ACME Corporation`,
          branchOrLocationName: `Melbourne Branch`,
          abn: `00000000001`,
          crmGuid: `guid-002`,
          streetAddress: {
            suburb: `Melbourne`,
            state: `VIC`,
            postcode: `3000`,
            streetLine1: `100 Collins St`,
          },
        },
      ]),
      (g = {
        organisation: `ACME Corporation`,
        trading: `ACME Corporation`,
        branch: `Sydney Office`,
        homeAccountId: `mock-id`,
        abn: `00000000001`,
        userAcceptedTermsOfUse: !0,
        accountCreationCompleted: !0,
        accountContactCompleted: !0,
        currentTermsVersion: `1`,
        defaultOrganisationId: 1,
        organisationCRMGuid: `guid-001`,
        organisationIsCompleted: !0,
        isDefaultOrganisation: !0,
      }),
      (_ = async (e) => {
        let t = await m.findByRole(`dialog`, { name: e });
        return (await me(() => d(t).toBeVisible()), t);
      }),
      (v = async (e) => ({
        selectedBranch: await p(e).findByRole(`radio`, {
          name: /acme sydney office/iu,
        }),
        alternateBranch: await p(e).findByRole(`radio`, {
          name: /acme melbourne branch/iu,
        }),
      })),
      (y = () => ({
        requests: [],
        defaultOrganisation: [],
        organisationAndBranch: [],
        branchSelectorVisibility: [],
        rfqDeleteVisibility: [],
      })),
      (b = { current: y() }),
      (x = {
        decorators: [te],
        beforeEach() {
          return (
            delete globalThis.document.body.dataset
              .storybookOrganisationLookupCount,
            (b.current = y()),
            () => {
              ((b.current = y()), oe());
            }
          );
        },
        parameters: { layout: `centered` },
      }),
      (S = (e, t) =>
        new Response(JSON.stringify(e), {
          status: 200,
          headers: { 'Content-Type': `application/json` },
          ...t,
        })),
      (C = (e) =>
        typeof e == `string` ? e : e instanceof URL ? e.toString() : e.url),
      (w =
        (e = h) =>
        (t, n) => {
          let r = C(t);
          if (n?.method === `PUT`)
            return (
              b.current.requests.push({
                method: n.method,
                url: r,
                body: typeof n.body == `string` ? JSON.parse(n.body) : null,
              }),
              Promise.resolve(new Response(``, { status: 200 }))
            );
          if (r.includes(`/api/organisations/`)) {
            let t =
              Number(
                globalThis.document.body.dataset
                  .storybookOrganisationLookupCount ?? `0`,
              ) + 1;
            return (
              (globalThis.document.body.dataset.storybookOrganisationLookupCount =
                String(t)),
              Promise.resolve(S(e))
            );
          }
          return r.includes(`/api/users/default-organisation`)
            ? Promise.resolve(S({}))
            : Promise.resolve(new Response(`Not found`, { status: 404 }));
        }),
      (T = [
        {
          path: `/`,
          element: (0, pe.jsx)(`h1`, { children: `Dashboard destination` }),
        },
      ]),
      (E = async (e) => {
        (await f.keyboard(`{Escape}`), await d(e).toBeVisible());
      }),
      (D = {
        accountDetails: g,
        fetch: w(),
        initialEntries: [`/branches`],
        destinationRoutes: T,
        accountDispatch: {
          setDefaultOrganisationId: (e, t) => {
            b.current.defaultOrganisation.push([e, t]);
          },
          setOrganisationAndBranch: (e, t, n) => {
            b.current.organisationAndBranch.push([e, t, n]);
          },
        },
      }),
      (O = {
        accountDetails: g,
        fetch: w(),
        initialEntries: [`/request`],
        destinationRoutes: T,
      }));
  }))();
}
var A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    ((A = re()),
      ie(),
      se(),
      ue(),
      de(),
      i(),
      le(),
      k(),
      (j = s()),
      (M = ({ triggerLabel: e, openModal: t, children: n }) => {
        let [i, a] = (0, A.useState)({
            showBranchSelector: !1,
            showRFQDeleteModal: !1,
            branchSelectionModalMode: l.SelectAndEditOrg,
          }),
          o = (0, A.useMemo)(
            () => ({
              setShowBranchSelector: (e) => {
                (b.current.branchSelectorVisibility.push(e),
                  a((t) => ({ ...t, showBranchSelector: e })));
              },
              setShowRFQDeleteModal: (e, t) => {
                (b.current.rfqDeleteVisibility.push([e, t]),
                  a((n) => ({ ...n, showRFQDeleteModal: e, rfqId: t })));
              },
              setShowRFQSelectModal: () => void 0,
            }),
            [],
          );
        return (0, j.jsx)(r.Provider, {
          value: i,
          children: (0, j.jsxs)(ne.Provider, {
            value: o,
            children: [
              (0, j.jsx)(c, {
                onClick: () => {
                  t(o);
                },
                children: e,
              }),
              n(i),
            ],
          }),
        });
      }),
      (N = () => {
        let [e, t] = (0, A.useState)(!0);
        return (0, j.jsxs)(`div`, {
          children: [
            (0, j.jsx)(c, {
              onClick: () => {
                t(!0);
              },
              children: `Open confirmation`,
            }),
            (0, j.jsx)(ce, {
              isOpen: e,
              closeModal: () => {
                t(!1);
              },
              onModalYes: () => {
                t(!1);
              },
              onModalNo: () => {
                t(!1);
              },
              titleText: `Delete this request?`,
              bodyText: `Are you sure you want to delete this draft request? This action cannot be undone.`,
              noButtonTitle: `Cancel`,
              yesButtonTitle: `Yes, delete`,
            }),
          ],
        });
      }),
      (P = () => {
        let [e, t] = (0, A.useState)(!1),
          [n, r] = (0, A.useState)(`No choice made`);
        return (0, j.jsxs)(`div`, {
          children: [
            (0, j.jsx)(c, {
              onClick: () => {
                t(!0);
              },
              children: `Open confirmation modal`,
            }),
            (0, j.jsx)(`output`, { children: n }),
            (0, j.jsx)(ce, {
              isOpen: e,
              closeModal: () => {
                t(!1);
              },
              onModalYes: () => {
                r(`Saved draft and exited`);
              },
              onModalNo: () => {
                r(`Chose to continue editing`);
              },
              titleText: `Save and exit?`,
              bodyText: `Your changes will be saved as a draft. You can continue editing from the dashboard.`,
              noButtonTitle: `Continue editing`,
              yesButtonTitle: `Save and exit`,
            }),
          ],
        });
      }),
      (F = () =>
        (0, j.jsx)(M, {
          triggerLabel: `Manage branch or location`,
          openModal: (e) => {
            e.setShowBranchSelector(!0);
          },
          children: (e) => (e.showBranchSelector ? (0, j.jsx)(u, {}) : null),
        })),
      (I = () =>
        (0, j.jsx)(M, {
          triggerLabel: `Delete draft request`,
          openModal: (e) => {
            e.setShowRFQDeleteModal(!0, `RFQ-2024-001234`);
          },
          children: (e) => (e.showRFQDeleteModal ? (0, j.jsx)(fe, {}) : null),
        })));
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, he;
function ge() {
  return (ge = e(() => {
    (o(),
      ue(),
      de(),
      a(),
      le(),
      L(),
      k(),
      (R = s()),
      ({
        expect: z,
        userEvent: B,
        within: V,
        screen: H,
        waitFor: U,
      } = __STORYBOOK_MODULE_TEST__),
      (W = ee.meta({
        title: `Modals`,
        decorators: x.decorators,
        beforeEach: () => x.beforeEach(),
        parameters: {
          ...x.parameters,
          docs: {
            description: {
              component: `Demonstrates confirmation, branch selection, and quote deletion modals, including keyboard behavior and focus restoration.`,
            },
          },
        },
      })),
      (G = W.story({
        render: () => (0, R.jsx)(N, {}),
        play: async ({ canvasElement: e }) => {
          let t = V(e),
            n = await _(/delete this request\?/iu);
          (await z(
            V(n).getByRole(`button`, { name: /yes, delete/iu }),
          ).toBeInTheDocument(),
            await z(
              V(n).getByRole(`button`, { name: /^cancel$/iu }),
            ).toBeInTheDocument(),
            await z(
              t.getByRole(`button`, { name: `Open confirmation` }),
            ).toBeInTheDocument(),
            await B.click(V(n).getByRole(`button`, { name: /^cancel$/iu })),
            await U(() =>
              z(
                H.queryByRole(`dialog`, { name: /delete this request\?/iu }),
              ).not.toBeInTheDocument(),
            ));
        },
      })),
      (K = W.story({
        render: () => (0, R.jsx)(P, {}),
        play: async ({ canvasElement: e }) => {
          let t = V(e),
            n = await t.findByRole(`button`, {
              name: `Open confirmation modal`,
            });
          (await z(n).toHaveAccessibleName(`Open confirmation modal`),
            await B.click(n));
          let r = await _(/save and exit\?/iu);
          (await z(V(r).getByText(/saved as a draft/iu)).toBeVisible(),
            await z(
              V(r).getByRole(`button`, { name: /save and exit/iu }),
            ).toBeInTheDocument(),
            await z(
              V(r).getByRole(`button`, { name: /continue editing/iu }),
            ).toBeInTheDocument(),
            await B.keyboard(`{Escape}`),
            await z(r).toBeVisible(),
            await z(t.getByRole(`status`)).toHaveTextContent(`No choice made`),
            await B.click(
              V(r).getByRole(`button`, { name: /continue editing/iu }),
            ),
            await U(() =>
              z(
                H.queryByRole(`dialog`, { name: /save and exit\?/iu }),
              ).not.toBeInTheDocument(),
            ),
            await z(t.getByRole(`status`)).toHaveTextContent(
              `Chose to continue editing`,
            ),
            await U(() => z(n).toHaveFocus()),
            await B.click(n));
          let i = await H.findByRole(`dialog`, { name: /save and exit\?/iu });
          (await B.click(
            V(i).getByRole(`button`, { name: /^save and exit$/iu }),
          ),
            await U(() =>
              z(
                H.queryByRole(`dialog`, { name: /save and exit\?/iu }),
              ).not.toBeInTheDocument(),
            ),
            await z(t.getByRole(`status`)).toHaveTextContent(
              `Saved draft and exited`,
            ),
            await U(() => z(n).toHaveFocus()));
        },
      })),
      (q = W.story({
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            accountDetails: g,
            fetch: w(),
            modalState: {
              showBranchSelector: !0,
              showRFQDeleteModal: !1,
              branchSelectionModalMode: l.SelectAndEditOrg,
            },
          },
        },
        render: () => (0, R.jsx)(u, {}),
        play: async () => {
          let e = await _(/manage your branch or location/iu);
          await z(
            V(e).getByText(/branches or locations are available/iu),
          ).toBeVisible();
          let { selectedBranch: t, alternateBranch: n } = await v(e);
          (await z(t).toBeChecked(),
            await z(n).not.toBeChecked(),
            await z(
              V(e).getByRole(`link`, { name: /add branch or location/iu }),
            ).toBeVisible());
          let r = V(e).getAllByRole(`link`, {
            name: /edit details for this branch\/location/iu,
          });
          (await z(r).toHaveLength(2),
            await B.click(n),
            await U(async () => {
              (await z(n).toBeChecked(), await z(t).not.toBeChecked());
            }),
            await B.click(t),
            await U(async () => {
              (await z(t).toBeChecked(), await z(n).not.toBeChecked());
            }));
        },
      })),
      (J = W.story({
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            accountDetails: g,
            fetch: w(),
            modalState: {
              showBranchSelector: !0,
              showRFQDeleteModal: !1,
              branchSelectionModalMode: l.RFQSelectOrg,
              rfqId: `RFQ-2024-001234`,
            },
          },
        },
        render: () => (0, R.jsx)(u, {}),
        play: async () => {
          let e = await _(/change branch\/location/iu);
          await z(
            V(e).getByText(
              /select default branch or location name to manage/iu,
            ),
          ).toBeVisible();
          let { selectedBranch: t, alternateBranch: n } = await v(e);
          (await z(t).toBeChecked(),
            await z(
              V(e).queryByRole(`link`, { name: /add branch or location/iu }),
            ).not.toBeInTheDocument(),
            await z(
              V(e).queryByRole(`link`, {
                name: /edit details for this branch\/location/iu,
              }),
            ).not.toBeInTheDocument(),
            await B.click(n),
            await U(async () => {
              (await z(n).toBeChecked(), await z(t).not.toBeChecked());
            }));
        },
      })),
      (Y = W.story({
        parameters: { docs: { story: { inline: !1 } }, portal: D },
        render: () => (0, R.jsx)(F, {}),
        play: async ({ canvas: e }) => {
          await B.click(
            await e.findByRole(`button`, { name: `Manage branch or location` }),
          );
          let t = await H.findByRole(`dialog`, {
            name: /manage your branch or location/iu,
          });
          (await B.click(
            await V(t).findByRole(`radio`, { name: /acme melbourne branch/iu }),
          ),
            await E(t),
            await B.click(
              V(t).getByRole(`button`, { name: /save and continue/iu }),
            ),
            await z(
              await e.findByRole(`heading`, { name: `Dashboard destination` }),
            ).toBeVisible(),
            await z(b.current.requests).toEqual([
              {
                method: `PUT`,
                url: `/api/users/set-default-organisation`,
                body: { defaultOrganisationId: 2 },
              },
            ]),
            await z(b.current.defaultOrganisation).toEqual([[2, `guid-002`]]),
            await z(b.current.organisationAndBranch).toEqual([
              [`ACME Corporation`, `ACME Corporation`, `Melbourne Branch`],
            ]),
            await z(b.current.branchSelectorVisibility).toEqual([!0, !1]));
        },
      })),
      (X = W.story({
        parameters: { docs: { story: { inline: !1 } }, portal: D },
        render: () => (0, R.jsx)(F, {}),
        play: async ({ canvas: e }) => {
          let t = await e.findByRole(`button`, {
            name: `Manage branch or location`,
          });
          await B.click(t);
          let n = await H.findByRole(`dialog`, {
              name: /manage your branch or location/iu,
            }),
            r = await V(n).findByRole(`radio`, {
              name: /acme melbourne branch/iu,
            });
          (await B.click(r),
            await U(() => z(r).toBeChecked()),
            await B.click(V(n).getByRole(`button`, { name: /cancel/iu })),
            await U(() =>
              z(
                H.queryByRole(`dialog`, { name: /manage your branch/iu }),
              ).not.toBeInTheDocument(),
            ),
            await U(() => z(t).toHaveFocus()),
            await z(b.current.branchSelectorVisibility).toEqual([!0, !1]),
            await z(b.current.requests).toEqual([]),
            await z(b.current.defaultOrganisation).toEqual([]),
            await B.click(t));
          let i = await H.findByRole(`dialog`, {
            name: /manage your branch or location/iu,
          });
          await z(
            await V(i).findByRole(`radio`, { name: `ACME Sydney Office` }),
          ).toBeChecked();
        },
      })),
      (Z = W.story({
        parameters: {
          portal: {
            accountDetails: g,
            modalState: {
              showBranchSelector: !1,
              showRFQDeleteModal: !0,
              rfqId: `RFQ-2024-001234`,
            },
          },
        },
        render: () => (0, R.jsx)(fe, {}),
        play: async () => {
          let e = await _(/confirm deletion/iu);
          (await z(V(e).getByText(/RFQ-2024-001234/u)).toBeInTheDocument(),
            await z(
              V(e).getByRole(`button`, { name: /^cancel$/iu }),
            ).toBeInTheDocument(),
            await z(
              V(e).getByRole(`button`, { name: /yes, delete/iu }),
            ).toBeInTheDocument());
        },
      })),
      (Q = W.story({
        parameters: { portal: O },
        render: () => (0, R.jsx)(I, {}),
        play: async ({ canvas: e }) => {
          let t = await e.findByRole(`button`, {
            name: `Delete draft request`,
          });
          await B.click(t);
          let n = await _(/confirm deletion/iu);
          (await z(V(n).getByText(/RFQ-2024-001234/u)).toBeInTheDocument(),
            await E(n),
            await B.click(V(n).getByRole(`button`, { name: /^cancel$/iu })),
            await U(() =>
              z(
                H.queryByRole(`dialog`, { name: /confirm deletion/iu }),
              ).not.toBeInTheDocument(),
            ),
            await U(() =>
              z(
                e.getByRole(`button`, { name: `Delete draft request` }),
              ).toHaveFocus(),
            ),
            await z(b.current.rfqDeleteVisibility).toEqual([
              [!0, `RFQ-2024-001234`],
              [!1, ``],
            ]),
            await z(b.current.requests).toEqual([]));
        },
      })),
      ($ = W.story({
        parameters: { portal: O },
        render: () => (0, R.jsx)(I, {}),
        play: async ({ canvas: e }) => {
          await B.click(
            await e.findByRole(`button`, { name: `Delete draft request` }),
          );
          let n = await H.findByRole(`dialog`, { name: /confirm deletion/iu });
          (await B.click(V(n).getByRole(`button`, { name: /yes, delete/iu })),
            await z(
              await e.findByRole(`heading`, { name: `Dashboard destination` }),
            ).toBeVisible(),
            await z(b.current.requests).toEqual([
              {
                method: `PUT`,
                url: `/api/application/RFQ-2024-001234/delete`,
                body: { applicationType: t.QuoteRequest },
              },
            ]),
            await z(
              globalThis.sessionStorage.getItem(`dashboardNotification`),
            ).toContain(`The draft request has been successfully deleted`));
        },
      })),
      (he = [
        `ConfirmationOpen`,
        `ConfirmationClosed`,
        `BranchSelectorSelectAndEdit`,
        `BranchSelectorRFQMode`,
        `BranchSelectorSaveSelection`,
        `BranchSelectorCancelDiscardsSelection`,
        `RFQDeleteConfirmation`,
        `RFQDeleteCancelRestoresFocus`,
        `RFQDeleteConfirmed`,
      ]),
      (G.input.parameters = {
        ...G.input.parameters,
        docs: {
          ...G.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <DeleteConfirmationDemo />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // Modal renders via React Bootstrap portal into document.body — use screen
    const dialog = await findVisibleDialog(/delete this request\\?/iu);
    await expect(within(dialog).getByRole('button', {
      name: /yes, delete/iu
    })).toBeInTheDocument();
    await expect(within(dialog).getByRole('button', {
      name: /^cancel$/iu
    })).toBeInTheDocument();
    // Button is still in the canvas
    await expect(canvas.getByRole('button', {
      name: 'Open confirmation'
    })).toBeInTheDocument();

    // SB-018: clicking No closes the modal
    await userEvent.click(within(dialog).getByRole('button', {
      name: /^cancel$/iu
    }));
    await waitFor(() => expect(screen.queryByRole('dialog', {
      name: /delete this request\\?/iu
    })).not.toBeInTheDocument());
  }
})`,
            ...G.input.parameters?.docs?.source,
          },
        },
      }),
      (K.input.parameters = {
        ...K.input.parameters,
        docs: {
          ...K.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <SaveAndExitDemo />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButton = await canvas.findByRole('button', {
      name: 'Open confirmation modal'
    });
    await expect(openButton).toHaveAccessibleName('Open confirmation modal');
    await userEvent.click(openButton);
    // Modal renders via React Bootstrap portal into document.body — use screen
    const dialog = await findVisibleDialog(/save and exit\\?/iu);
    await expect(within(dialog).getByText(/saved as a draft/iu)).toBeVisible();
    await expect(within(dialog).getByRole('button', {
      name: /save and exit/iu
    })).toBeInTheDocument();
    await expect(within(dialog).getByRole('button', {
      name: /continue editing/iu
    })).toBeInTheDocument();

    // keyboard={false}: Escape must not dismiss the modal
    await userEvent.keyboard('{Escape}');
    await expect(dialog).toBeVisible();
    await expect(canvas.getByRole('status')).toHaveTextContent('No choice made');

    // Cancel path: closes, reports the choice and returns focus to the trigger
    await userEvent.click(within(dialog).getByRole('button', {
      name: /continue editing/iu
    }));
    await waitFor(() => expect(screen.queryByRole('dialog', {
      name: /save and exit\\?/iu
    })).not.toBeInTheDocument());
    await expect(canvas.getByRole('status')).toHaveTextContent('Chose to continue editing');
    await waitFor(() => expect(openButton).toHaveFocus());

    // Confirm path: closes and reports the confirmed choice
    await userEvent.click(openButton);
    const reopened = await screen.findByRole('dialog', {
      name: /save and exit\\?/iu
    });
    await userEvent.click(within(reopened).getByRole('button', {
      name: /^save and exit$/iu
    }));
    await waitFor(() => expect(screen.queryByRole('dialog', {
      name: /save and exit\\?/iu
    })).not.toBeInTheDocument());
    await expect(canvas.getByRole('status')).toHaveTextContent('Saved draft and exited');
    await waitFor(() => expect(openButton).toHaveFocus());
  }
})`,
            ...K.input.parameters?.docs?.source,
          },
        },
      }),
      (q.input.parameters = {
        ...q.input.parameters,
        docs: {
          ...q.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      accountDetails: mockAccountDetails,
      fetch: createBranchSelectorFetch(),
      modalState: {
        showBranchSelector: true,
        showRFQDeleteModal: false,
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg
      }
    }
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/manage your branch or location/iu);
    await expect(within(dialog).getByText(/branches or locations are available/iu)).toBeVisible();
    const {
      selectedBranch,
      alternateBranch
    } = await findBranchRadios(dialog);
    await expect(selectedBranch).toBeChecked();
    await expect(alternateBranch).not.toBeChecked();
    await expect(within(dialog).getByRole('link', {
      name: /add branch or location/iu
    })).toBeVisible();
    const editLinks = within(dialog).getAllByRole('link', {
      name: /edit details for this branch\\/location/iu
    });
    await expect(editLinks).toHaveLength(2);
    await userEvent.click(alternateBranch);
    await waitFor(async () => {
      await expect(alternateBranch).toBeChecked();
      await expect(selectedBranch).not.toBeChecked();
    });
    await userEvent.click(selectedBranch);
    await waitFor(async () => {
      await expect(selectedBranch).toBeChecked();
      await expect(alternateBranch).not.toBeChecked();
    });
  }
})`,
            ...q.input.parameters?.docs?.source,
          },
        },
      }),
      (J.input.parameters = {
        ...J.input.parameters,
        docs: {
          ...J.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      accountDetails: mockAccountDetails,
      fetch: createBranchSelectorFetch(),
      modalState: {
        showBranchSelector: true,
        showRFQDeleteModal: false,
        branchSelectionModalMode: BranchSelectionModalMode.RFQSelectOrg,
        rfqId: 'RFQ-2024-001234'
      }
    }
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/change branch\\/location/iu);
    await expect(within(dialog).getByText(/select default branch or location name to manage/iu)).toBeVisible();
    const {
      selectedBranch,
      alternateBranch
    } = await findBranchRadios(dialog);
    await expect(selectedBranch).toBeChecked();
    await expect(within(dialog).queryByRole('link', {
      name: /add branch or location/iu
    })).not.toBeInTheDocument();
    await expect(within(dialog).queryByRole('link', {
      name: /edit details for this branch\\/location/iu
    })).not.toBeInTheDocument();
    await userEvent.click(alternateBranch);
    await waitFor(async () => {
      await expect(alternateBranch).toBeChecked();
      await expect(selectedBranch).not.toBeChecked();
    });
  }
})`,
            ...J.input.parameters?.docs?.source,
          },
        },
      }),
      (Y.input.parameters = {
        ...Y.input.parameters,
        docs: {
          ...Y.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: branchSelectorPortal
  },
  render: () => <BranchSelectorHost />,
  play: async ({
    canvas
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Manage branch or location'
    }));
    const dialog = await screen.findByRole('dialog', {
      name: /manage your branch or location/iu
    });
    await userEvent.click(await within(dialog).findByRole('radio', {
      name: /acme melbourne branch/iu
    }));
    await expectEscapeLeavesOpen(dialog);
    await userEvent.click(within(dialog).getByRole('button', {
      name: /save and continue/iu
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Dashboard destination'
    })).toBeVisible();
    await expect(observed.current.requests).toEqual([{
      method: 'PUT',
      url: '/api/users/set-default-organisation',
      body: {
        defaultOrganisationId: 2
      }
    }]);
    await expect(observed.current.defaultOrganisation).toEqual([[2, 'guid-002']]);
    await expect(observed.current.organisationAndBranch).toEqual([['ACME Corporation', 'ACME Corporation', 'Melbourne Branch']]);
    await expect(observed.current.branchSelectorVisibility).toEqual([true, false]);
  }
})`,
            ...Y.input.parameters?.docs?.source,
          },
        },
      }),
      (X.input.parameters = {
        ...X.input.parameters,
        docs: {
          ...X.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: branchSelectorPortal
  },
  render: () => <BranchSelectorHost />,
  play: async ({
    canvas
  }) => {
    const trigger = await canvas.findByRole('button', {
      name: 'Manage branch or location'
    });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', {
      name: /manage your branch or location/iu
    });
    const melbourne = await within(dialog).findByRole('radio', {
      name: /acme melbourne branch/iu
    });
    await userEvent.click(melbourne);
    await waitFor(() => expect(melbourne).toBeChecked());
    await userEvent.click(within(dialog).getByRole('button', {
      name: /cancel/iu
    }));
    await waitFor(() => expect(screen.queryByRole('dialog', {
      name: /manage your branch/iu
    })).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(observed.current.branchSelectorVisibility).toEqual([true, false]);
    await expect(observed.current.requests).toEqual([]);
    await expect(observed.current.defaultOrganisation).toEqual([]);

    // Reopening shows the saved default again, not the discarded selection
    await userEvent.click(trigger);
    const reopened = await screen.findByRole('dialog', {
      name: /manage your branch or location/iu
    });
    await expect(await within(reopened).findByRole('radio', {
      name: 'ACME Sydney Office'
    })).toBeChecked();
  }
})`,
            ...X.input.parameters?.docs?.source,
          },
        },
      }),
      (Z.input.parameters = {
        ...Z.input.parameters,
        docs: {
          ...Z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      accountDetails: mockAccountDetails,
      modalState: {
        showBranchSelector: false,
        showRFQDeleteModal: true,
        rfqId: 'RFQ-2024-001234'
      }
    }
  },
  render: () => <RFQDeleteModal />,
  play: async () => {
    // RFQDeleteModal renders via React Bootstrap portal into document.body — use screen
    const dialog = await findVisibleDialog(/confirm deletion/iu);
    await expect(within(dialog).getByText(/RFQ-2024-001234/u)).toBeInTheDocument();
    await expect(within(dialog).getByRole('button', {
      name: /^cancel$/iu
    })).toBeInTheDocument();
    await expect(within(dialog).getByRole('button', {
      name: /yes, delete/iu
    })).toBeInTheDocument();
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }),
      (Q.input.parameters = {
        ...Q.input.parameters,
        docs: {
          ...Q.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: rfqDeletePortal
  },
  render: () => <RfqDeleteHost />,
  play: async ({
    canvas
  }) => {
    const trigger = await canvas.findByRole('button', {
      name: 'Delete draft request'
    });
    await userEvent.click(trigger);
    // RFQDeleteModal renders via React Bootstrap portal into document.body — use screen
    const dialog = await findVisibleDialog(/confirm deletion/iu);
    await expect(within(dialog).getByText(/RFQ-2024-001234/u)).toBeInTheDocument();
    await expectEscapeLeavesOpen(dialog);
    await userEvent.click(within(dialog).getByRole('button', {
      name: /^cancel$/iu
    }));
    await waitFor(() => expect(screen.queryByRole('dialog', {
      name: /confirm deletion/iu
    })).not.toBeInTheDocument());
    await waitFor(() => expect(canvas.getByRole('button', {
      name: 'Delete draft request'
    })).toHaveFocus());
    await expect(observed.current.rfqDeleteVisibility).toEqual([[true, 'RFQ-2024-001234'], [false, '']]);
    await expect(observed.current.requests).toEqual([]);
  }
})`,
            ...Q.input.parameters?.docs?.source,
          },
        },
      }),
      ($.input.parameters = {
        ...$.input.parameters,
        docs: {
          ...$.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: rfqDeletePortal
  },
  render: () => <RfqDeleteHost />,
  play: async ({
    canvas
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Delete draft request'
    }));
    const dialog = await screen.findByRole('dialog', {
      name: /confirm deletion/iu
    });
    await userEvent.click(within(dialog).getByRole('button', {
      name: /yes, delete/iu
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Dashboard destination'
    })).toBeVisible();
    await expect(observed.current.requests).toEqual([{
      method: 'PUT',
      url: '/api/application/RFQ-2024-001234/delete',
      body: {
        applicationType: ApplicationType.QuoteRequest
      }
    }]);
    await expect(globalThis.sessionStorage.getItem('dashboardNotification')).toContain('The draft request has been successfully deleted');
  }
})`,
            ...$.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
ge();
export {
  X as BranchSelectorCancelDiscardsSelection,
  J as BranchSelectorRFQMode,
  Y as BranchSelectorSaveSelection,
  q as BranchSelectorSelectAndEdit,
  K as ConfirmationClosed,
  G as ConfirmationOpen,
  Q as RFQDeleteCancelRestoresFocus,
  Z as RFQDeleteConfirmation,
  $ as RFQDeleteConfirmed,
  he as __namedExportsOrder,
};
