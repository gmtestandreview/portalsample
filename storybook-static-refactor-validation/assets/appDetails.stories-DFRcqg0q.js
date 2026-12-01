'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { c as a, g as o, i as s, o as c } from './react-runtime-CRRwjgl8.js';
import { n as l, t as u } from './appDetails-PvN5ADt_.js';
var d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (n(),
      a(),
      t(),
      l(),
      (d = o()),
      ({ within: f, expect: p } = __STORYBOOK_MODULE_TEST__),
      (m = {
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
      (h = (e) => {
        let t;
        return (
          (t = typeof e == `string` ? e : `url` in e ? e.url : e.href),
          t.includes(`app-details`)
            ? Promise.resolve(
                new Response(JSON.stringify({ applicationDetails: m }), {
                  status: 200,
                  headers: { 'content-type': `application/json` },
                }),
              )
            : Promise.resolve(
                new Response(`0`, {
                  status: 200,
                  headers: { 'content-type': `application/json` },
                }),
              )
        );
      }),
      (g = r.meta({
        title: `Routes/TypeApproval/Manage/ApplicationDetails`,
        component: u,
        decorators: [
          i,
          (e) =>
            (0, d.jsx)(c, {
              children: (0, d.jsx)(s, {
                path: `/ta/:id/manage`,
                element: (0, d.jsx)(e, {}),
              }),
            }),
        ],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/ta/PA-2024-0001/manage`],
            fetch: h,
          },
        },
      })),
      (_ = g.story({
        play: async ({ canvasElement: e }) => {
          let t = f(e);
          (await p(
            await t.findByRole(`heading`, { name: `Application status` }),
          ).toBeInTheDocument(),
            await p(await t.findByText(`PA-2024-0001`)).toBeVisible());
        },
      })),
      (v = [`DetailsTab`]),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // Once the application loads, the status section and reference render.
    await expect(await canvas.findByRole('heading', {
      name: 'Application status'
    })).toBeInTheDocument();
    await expect(await canvas.findByText('PA-2024-0001')).toBeVisible();
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
y();
export { _ as DetailsTab, v as __namedExportsOrder };
