'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  A as t,
  _t as n,
  a as r,
  gt as i,
  j as a,
  n as o,
  r as s,
  s as c,
} from './iframe-CffCyD2k.js';
import { g as l } from './react-runtime-CRRwjgl8.js';
import { o as u, s as d } from './browser-X-SPwIES.js';
import { n as f, t as p } from './NMIContactDetails-DDzAs4ye.js';
import { n as ee, t as te } from './submittedSuccess-CugKf6j4.js';
import { n as ne, t as re } from './created-DY36SpeE.js';
import { n as ie, t as m } from './contactDetails-BkJeo7sb.js';
import {
  i as h,
  n as g,
  r as _,
  t as v,
} from './how-to-setup-access-DjR6tmcQ.js';
import { n as y, t as b } from './help-guide-C4CeoUNq.js';
import { n as ae, t as x } from './reportDetails-D7i5AYZO.js';
import { n as oe, t as se } from './created-rCm0hFzf.js';
import {
  a as S,
  i as C,
  n as w,
  o as T,
  r as E,
  t as D,
} from './sign-out-ynbWBx5X.js';
import { n as O, t as k } from './appDetails-PvN5ADt_.js';
var A, j;
function M() {
  return (M = e(() => {
    (O(), (A = l()), (j = () => (0, A.jsx)(k, {})));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (n(),
      d(),
      o(),
      r(),
      t(),
      ee(),
      ne(),
      ie(),
      h(),
      g(),
      y(),
      f(),
      ae(),
      oe(),
      T(),
      C(),
      w(),
      M(),
      (N = l()),
      ({ expect: P } = __STORYBOOK_MODULE_TEST__),
      (F = a),
      (I = {
        patternApprovalType: `Non-automatic weighing instrument`,
        messageCount: 0,
        referenceId: `PA-2024-0001`,
        status: `Submitted`,
        statusDetail: `Under assessment by NMI`,
        title: `Non-automatic weighing instrument`,
        submittedDate: `2024-03-01T00:00:00Z`,
        lastUpdated: `2024-03-20T00:00:00Z`,
        assessedAs: `Class II`,
      }),
      (L = (e) => {
        let t;
        t = typeof e == `string` ? e : `url` in e ? e.url : e.href;
        let n = t.includes(`app-details`)
          ? JSON.stringify({ applicationDetails: I })
          : `0`;
        return Promise.resolve(
          new globalThis.Response(n, {
            status: 200,
            headers: { 'content-type': `application/json` },
          }),
        );
      }),
      (R = s.meta({
        title: `Routes/ExportCoverage`,
        decorators: [c],
        parameters: {
          layout: `fullscreen`,
          portal: { authenticated: !0 },
          docs: {
            description: {
              component: `Mounts route exports under the portal providers and checks that each route renders its primary content.`,
            },
          },
        },
      })),
      (z = R.story({
        render: () => (0, N.jsx)(te, {}),
        parameters: {
          portal: {
            routePath: `/accept-quote/:id/submitted`,
            initialEntries: [`/accept-quote/QA-2024-000900/submitted`],
          },
        },
        beforeEach({ msw: e }) {
          e.use(
            i.get(`/api/accept-quote/:id/payment-details`, () =>
              u.json({ acceptQuotePreInfo: { paymentTerms: `Prepaid` } }),
            ),
          );
        },
        play: async ({ canvas: e }) => {
          (await P(
            await e.findByRole(`heading`, {
              name: `Your accepted quote has been successfully submitted`,
            }),
            `route-wrapper-mounted`,
          ).toBeVisible(),
            await P(await e.findByText(`Prepayment required`)).toBeVisible());
        },
      })),
      (B = R.story({
        render: () => (0, N.jsx)(re, {}),
        play: async ({ canvas: e }) => {
          (await P(
            await e.findByRole(`heading`, {
              name: /your portal account is ready/iu,
            }),
            `route-wrapper-mounted`,
          ).toBeVisible(),
            await P(e.getByTestId(`go-to-dashboard-button`)).toBeVisible());
        },
      })),
      (V = R.story({
        render: () => (0, N.jsx)(m, {}),
        parameters: { portal: { rhf: { defaultValues: { contact: {} } } } },
        play: async ({ canvas: e }) => {
          (await P(
            await e.findByRole(`heading`, { level: 2, name: `Contact` }),
            `route-wrapper-mounted`,
          ).toBeVisible(),
            await P(e.getByTestId(`info-summary`)).toBeVisible());
        },
      })),
      (H = R.story({
        render: () => (0, N.jsx)(_, {}),
        play: async ({ canvas: e }) => {
          await P(
            await e.findByRole(`heading`, {
              level: 1,
              name: `Frequently Asked Questions (FAQs)`,
            }),
            `route-wrapper-mounted`,
          ).toBeVisible();
        },
      })),
      (U = R.story({
        render: () => (0, N.jsx)(v, {}),
        play: async ({ canvas: e }) => {
          await P(
            await e.findByRole(`heading`, {
              level: 1,
              name: /how to set up access to the nmi services portal/iu,
            }),
            `route-wrapper-mounted`,
          ).toBeVisible();
        },
      })),
      (W = R.story({
        render: () => (0, N.jsx)(b, {}),
        play: async ({ canvas: e }) => {
          await P(
            await e.findByRole(`heading`, { level: 1, name: `Help guide` }),
            `route-wrapper-mounted`,
          ).toBeVisible();
        },
      })),
      (G = R.story({
        render: () =>
          (0, N.jsx)(p, {
            heading: `Contact your NMI test officer if you have any questions about the report outcomes.`,
            quotationData: F,
          }),
        play: async ({ canvas: e }) => {
          (await P(
            await e.findByRole(`heading`, {
              name: /contact your nmi test officer/iu,
            }),
            `route-wrapper-mounted`,
          ).toBeVisible(),
            await P(e.getByText(`Jordan Officer`)).toBeVisible());
        },
      })),
      (K = R.story({
        render: () => (0, N.jsx)(x, { reportData: F, fileError: !1 }),
        play: async ({ canvas: e }) => {
          (await P(
            await e.findByRole(`heading`, { name: `Measurement report` }),
            `route-wrapper-mounted`,
          ).toBeVisible(),
            await P(e.getByTestId(`info-summary`)).toBeVisible());
        },
      })),
      (q = R.story({
        render: () => (0, N.jsx)(se, {}),
        parameters: {
          portal: {
            routePath: `/request-for-quote/:id/created`,
            initialEntries: [`/request-for-quote/RFQ-2024-000892/created`],
          },
        },
        play: async ({ canvas: e }) => {
          (await P(
            await e.findByRole(`heading`, {
              name: `Your request has been submitted`,
            }),
            `route-wrapper-mounted`,
          ).toBeVisible(),
            await P(e.getByText(`Ref ID: RFQ-2024-000892`)).toBeVisible());
        },
      })),
      (J = R.story({
        render: () => (0, N.jsx)(S, {}),
        play: async ({ canvas: e }) => {
          await P(
            await e.findByRole(`heading`, { name: `Logging in...` }),
            `route-wrapper-mounted`,
          ).toBeVisible();
        },
      })),
      (Y = R.story({
        render: () => (0, N.jsx)(E, {}),
        play: async ({ canvas: e }) => {
          (await P(
            await e.findByRole(`heading`, {
              name: /to complete your log out, close your browser window/iu,
            }),
            `route-wrapper-mounted`,
          ).toBeVisible(),
            await P(e.getByTestId(`back-to-nmi-org-button`)).toBeVisible());
        },
      })),
      (X = R.story({
        render: () => (0, N.jsx)(D, {}),
        play: async ({ canvas: e }) => {
          await P(
            await e.findByText(`Logging out...`),
            `route-wrapper-mounted`,
          ).toBeVisible();
        },
      })),
      (Z = R.story({
        render: () => (0, N.jsx)(j, {}),
        parameters: {
          portal: {
            routePath: `/ta/:id/manage`,
            initialEntries: [`/ta/PA-2024-0001/manage`],
            fetch: L,
          },
        },
        play: async ({ canvas: e }) => {
          (await P(
            await e.findByRole(`heading`, { name: `Application status` }),
            `route-wrapper-mounted`,
          ).toBeInTheDocument(),
            await P(await e.findByText(`PA-2024-0001`)).toBeVisible());
        },
      })),
      (Q = [
        `AcceptQuoteSubmitted`,
        `AccountCreated`,
        `ContactDetails`,
        `HelpFaqs`,
        `HelpSetupAccess`,
        `HelpGuideRoute`,
        `MeasurementReportContact`,
        `MeasurementReportDetails`,
        `RequestForQuoteCreated`,
        `SignInRoute`,
        `SignOutHelperRoute`,
        `SignOutRoute`,
        `TypeApprovalManage`,
      ]),
      (z.input.parameters = {
        ...z.input.parameters,
        docs: {
          ...z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <SubmittedSuccess />,
  parameters: {
    portal: {
      routePath: '/accept-quote/:id/submitted',
      initialEntries: ['/accept-quote/QA-2024-000900/submitted']
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(http.get('/api/accept-quote/:id/payment-details', () => HttpResponse.json({
      acceptQuotePreInfo: {
        paymentTerms: 'Prepaid'
      }
    })));
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Your accepted quote has been successfully submitted'
    }), 'route-wrapper-mounted').toBeVisible();
    await expect(await canvas.findByText('Prepayment required')).toBeVisible();
  }
})`,
            ...z.input.parameters?.docs?.source,
          },
        },
      }),
      (B.input.parameters = {
        ...B.input.parameters,
        docs: {
          ...B.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <AccountCreatedRoute />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: /your portal account is ready/iu
    }), 'route-wrapper-mounted').toBeVisible();
    await expect(canvas.getByTestId('go-to-dashboard-button')).toBeVisible();
  }
})`,
            ...B.input.parameters?.docs?.source,
          },
        },
      }),
      (V.input.parameters = {
        ...V.input.parameters,
        docs: {
          ...V.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <ContactDetailsRoute />,
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          contact: {}
        }
      }
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      level: 2,
      name: 'Contact'
    }), 'route-wrapper-mounted').toBeVisible();
    await expect(canvas.getByTestId('info-summary')).toBeVisible();
  }
})`,
            ...V.input.parameters?.docs?.source,
          },
        },
      }),
      (H.input.parameters = {
        ...H.input.parameters,
        docs: {
          ...H.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <FaqsRoute />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      level: 1,
      name: 'Frequently Asked Questions (FAQs)'
    }), 'route-wrapper-mounted').toBeVisible();
  }
})`,
            ...H.input.parameters?.docs?.source,
          },
        },
      }),
      (U.input.parameters = {
        ...U.input.parameters,
        docs: {
          ...U.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <SetupAccessRoute />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      level: 1,
      name: /how to set up access to the nmi services portal/iu
    }), 'route-wrapper-mounted').toBeVisible();
  }
})`,
            ...U.input.parameters?.docs?.source,
          },
        },
      }),
      (W.input.parameters = {
        ...W.input.parameters,
        docs: {
          ...W.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <HelpGuide />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      level: 1,
      name: 'Help guide'
    }), 'route-wrapper-mounted').toBeVisible();
  }
})`,
            ...W.input.parameters?.docs?.source,
          },
        },
      }),
      (G.input.parameters = {
        ...G.input.parameters,
        docs: {
          ...G.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <ReportContact heading='Contact your NMI test officer if you have any questions about the report outcomes.' quotationData={reportData} />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: /contact your nmi test officer/iu
    }), 'route-wrapper-mounted').toBeVisible();
    await expect(canvas.getByText('Jordan Officer')).toBeVisible();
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
  render: () => <ReportDetails reportData={reportData} fileError={false} />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Measurement report'
    }), 'route-wrapper-mounted').toBeVisible();
    await expect(canvas.getByTestId('info-summary')).toBeVisible();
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
  render: () => <RequestForQuoteCreatedRoute />,
  parameters: {
    portal: {
      routePath: '/request-for-quote/:id/created',
      initialEntries: ['/request-for-quote/RFQ-2024-000892/created']
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Your request has been submitted'
    }), 'route-wrapper-mounted').toBeVisible();
    await expect(canvas.getByText('Ref ID: RFQ-2024-000892')).toBeVisible();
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
  render: () => <SignIn />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Logging in...'
    }), 'route-wrapper-mounted').toBeVisible();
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
  render: () => <SignOutHelper />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: /to complete your log out, close your browser window/iu
    }), 'route-wrapper-mounted').toBeVisible();
    await expect(canvas.getByTestId('back-to-nmi-org-button')).toBeVisible();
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
  render: () => <SignOut />,
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByText('Logging out...'), 'route-wrapper-mounted').toBeVisible();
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
  render: () => <TypeApprovalManageRoute />,
  parameters: {
    portal: {
      routePath: '/ta/:id/manage',
      initialEntries: ['/ta/PA-2024-0001/manage'],
      fetch: manageFetch
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(await canvas.findByRole('heading', {
      name: 'Application status'
    }), 'route-wrapper-mounted').toBeInTheDocument();
    await expect(await canvas.findByText('PA-2024-0001')).toBeVisible();
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
$();
export {
  z as AcceptQuoteSubmitted,
  B as AccountCreated,
  V as ContactDetails,
  H as HelpFaqs,
  W as HelpGuideRoute,
  U as HelpSetupAccess,
  G as MeasurementReportContact,
  K as MeasurementReportDetails,
  q as RequestForQuoteCreated,
  J as SignInRoute,
  Y as SignOutHelperRoute,
  X as SignOutRoute,
  Z as TypeApprovalManage,
  Q as __namedExportsOrder,
};
