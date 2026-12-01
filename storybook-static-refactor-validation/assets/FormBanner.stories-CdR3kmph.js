'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { c as a, g as o, u as s } from './react-runtime-CRRwjgl8.js';
import { n as c, t as l } from './RhfForm-Bx8EtA5e.js';
import { n as u, t as d } from './FormBanner-KnPp25KL.js';
var f, p, m, h, g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (n(),
      a(),
      t(),
      c(),
      u(),
      (f = o()),
      ({ expect: p, fn: m, waitFor: h, within: g } = __STORYBOOK_MODULE_TEST__),
      (_ = r.meta({
        title: `Components/Forms/FormBanner`,
        component: d,
        decorators: [i],
        parameters: { layout: `fullscreen` },
      })),
      (v = m()),
      (y = () => {
        let e = s();
        return (0, f.jsx)(`output`, {
          'aria-label': `Discard destination`,
          children: e.pathname,
        });
      }),
      (b = _.story({
        beforeEach: () => {
          v.mockClear();
        },
        args: {
          title: `Request for Quote`,
          refTitle: `RFQ-2024-001`,
          showSaveAndExitButton: !0,
        },
        render: (e) =>
          (0, f.jsx)(l, {
            initialValues: {},
            onSubmit: m(),
            onSaveAndExit: v,
            children: (0, f.jsx)(d, { ...e }),
          }),
        play: async ({ canvasElement: e }) => {
          let t = g(e),
            n = t.getByRole(`toolbar`, { name: `Form actions`, hidden: !0 });
          (await p(n).toBeInTheDocument(),
            t
              .getByRole(`button`, { name: `Save and exit`, hidden: !0 })
              .click(),
            await h(() => p(v).toHaveBeenCalledTimes(1)));
        },
      })),
      (x = _.story({
        args: {
          title: `Service Quote`,
          refTitle: `SQ-2024-042`,
          showGoToDashboardButton: !0,
        },
        play: async ({ canvasElement: e }) => {
          let t = g(e),
            n = t.getByTestId(`form-go-to-dashboard-portal-button`);
          (await p(
            t.getByTestId(`form-go-to-dashboard-portal-button`),
          ).toBeInTheDocument(),
            await p(n).toHaveTextContent(/go to dashboard/i));
        },
      })),
      (S = _.story({
        args: {
          title: `Measurement Report`,
          refTitle: `MR-2024-007`,
          discard: {
            locationOnDiscard: `/`,
            discardButtonTitle: `Discard changes`,
          },
        },
        render: (e) =>
          (0, f.jsxs)(f.Fragment, {
            children: [(0, f.jsx)(d, { ...e }), (0, f.jsx)(y, {})],
          }),
        play: async ({ canvasElement: e }) => {
          let t = g(e),
            n = t.getByTestId(`discard-changes-button`);
          (await p(n).toBeInTheDocument(),
            await p(n).toHaveTextContent(/discard changes/i),
            n.click(),
            await p(
              await t.findByLabelText(`Discard destination`),
            ).toHaveTextContent(`/`));
        },
      })),
      (C = _.story({
        args: { title: `Request for Quote`, refTitle: `RFQ-2024-001` },
      })),
      (w = [`SaveAndExit`, `GoToDashboard`, `WithDiscard`, `TitleOnly`]),
      (b.input.parameters = {
        ...b.input.parameters,
        docs: {
          ...b.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  // SaveAndExitButton reads the RHF shell, so the banner renders inside RhfForm.
  beforeEach: () => {
    onSaveAndExit.mockClear();
  },
  args: {
    title: 'Request for Quote',
    refTitle: 'RFQ-2024-001',
    showSaveAndExitButton: true
  },
  render: args => <RhfForm initialValues={{}} onSubmit={fn()} onSaveAndExit={onSaveAndExit}>\r
      <FormBanner {...args} />\r
    </RhfForm>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // The form actions toolbar should render
    const toolbar = canvas.getByRole('toolbar', {
      name: 'Form actions',
      hidden: true
    });
    await expect(toolbar).toBeInTheDocument();
    canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }).click();
    await waitFor(() => expect(onSaveAndExit).toHaveBeenCalledTimes(1));
  }
})`,
            ...b.input.parameters?.docs?.source,
          },
          description: {
            story: `SaveAndExit — shows the Save and Exit button in the form navbar.\r
Requires router context (useNavigate) provided by withPortalProviders.`,
            ...b.input.parameters?.docs?.description,
          },
        },
      }),
      (x.input.parameters = {
        ...x.input.parameters,
        docs: {
          ...x.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    title: 'Service Quote',
    refTitle: 'SQ-2024-042',
    showGoToDashboardButton: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const dashboardLink = canvas.getByTestId('form-go-to-dashboard-portal-button');
    await expect(canvas.getByTestId('form-go-to-dashboard-portal-button')).toBeInTheDocument();
    await expect(dashboardLink).toHaveTextContent(/go to dashboard/i);
  }
})`,
            ...x.input.parameters?.docs?.source,
          },
          description: {
            story: `GoToDashboard — shows the "Go to dashboard" link button in the form navbar.`,
            ...x.input.parameters?.docs?.description,
          },
        },
      }),
      (S.input.parameters = {
        ...S.input.parameters,
        docs: {
          ...S.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    title: 'Measurement Report',
    refTitle: 'MR-2024-007',
    discard: {
      locationOnDiscard: '/',
      discardButtonTitle: 'Discard changes'
    }
  },
  render: args => <>\r
      <FormBanner {...args} />\r
      <DiscardLocationProbe />\r
    </>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const discardButton = canvas.getByTestId('discard-changes-button');
    await expect(discardButton).toBeInTheDocument();
    await expect(discardButton).toHaveTextContent(/discard changes/i);
    discardButton.click();
    await expect(await canvas.findByLabelText('Discard destination')).toHaveTextContent('/');
  }
})`,
            ...S.input.parameters?.docs?.source,
          },
          description: {
            story: `WithDiscard — shows a Discard changes button that navigates to locationOnDiscard\r
when clicked.`,
            ...S.input.parameters?.docs?.description,
          },
        },
      }),
      (C.input.parameters = {
        ...C.input.parameters,
        docs: {
          ...C.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    title: 'Request for Quote',
    refTitle: 'RFQ-2024-001'
  }
})`,
            ...C.input.parameters?.docs?.source,
          },
          description: {
            story: `TitleOnly — renders the banner with just a title and reference, no action buttons.`,
            ...C.input.parameters?.docs?.description,
          },
        },
      }));
  }))();
}
T();
export {
  x as GoToDashboard,
  b as SaveAndExit,
  C as TitleOnly,
  S as WithDiscard,
  w as __namedExportsOrder,
};
