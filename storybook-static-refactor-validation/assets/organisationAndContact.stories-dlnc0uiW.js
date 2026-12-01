'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './organisationAndContact-DbPbD4-F.js';
var s, c, l, u;
function d() {
  return (d = e(() => {
    (n(),
      t(),
      a(),
      ({ expect: s } = __STORYBOOK_MODULE_TEST__),
      (c = r.meta({
        title: `Routes/TypeApproval/OrganisationAndContact`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: {
            authenticated: !0,
            initialEntries: [`/ta/PA-1/organisation-details`],
            rhf: {
              defaultValues: {
                sourceReferenceId: ``,
                organisationAndContact: { organisationType: ``, name: `` },
              },
            },
          },
        },
        args: { name: `organisationAndContact`, isSummary: !1 },
      })),
      (l = c.story({
        play: async ({ canvas: e }) => {
          let t = await e.findByLabelText(/organisation name/i);
          (await s(await e.findByText(`Organisation type`)).toBeInTheDocument(),
            await s(t).toBeInTheDocument());
        },
      })),
      (u = [`EditStep`]),
      (l.input.parameters = {
        ...l.input.parameters,
        docs: {
          ...l.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas
  }) => {
    const organisationName = await canvas.findByLabelText(/organisation name/i);
    await expect(await canvas.findByText('Organisation type')).toBeInTheDocument();
    await expect(organisationName).toBeInTheDocument();
  }
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
d();
export { l as EditStep, u as __namedExportsOrder };
