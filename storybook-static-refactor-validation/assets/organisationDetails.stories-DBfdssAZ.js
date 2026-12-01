'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './organisationDetails-DZOaMVRj.js';
var s, c, l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      t(),
      a(),
      ({ within: s, expect: c } = __STORYBOOK_MODULE_TEST__),
      (l = r.meta({
        title: `Routes/Account/OrganisationDetails`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: {
            rhf: {
              defaultValues: {
                name: `Acme Metrology Pty Ltd`,
                abn: `12345678901`,
                businessOrTradingName: `Acme Metrology`,
                branchOrLocationName: ``,
                isDefaultOrganisation: !1,
                businessWebsiteAddress: ``,
                streetAddress: ``,
                postalAddressSameAsStreetAddress: !0,
                postalAddress: ``,
              },
            },
          },
        },
      })),
      (u = l.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(
            t.getByRole(`heading`, { name: `Organisation details` }),
          ).toBeVisible(),
            await c(
              t.getByRole(`heading`, { name: `Business street address` }),
            ).toBeVisible(),
            await c(t.getByLabelText(/entity name/i)).toBeInTheDocument());
        },
      })),
      (d = [`Default`]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Organisation details'
    })).toBeVisible();
    await expect(canvas.getByRole('heading', {
      name: 'Business street address'
    })).toBeVisible();
    await expect(canvas.getByLabelText(/entity name/i)).toBeInTheDocument();
  }
})`,
            ...u.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
f();
export { u as Default, d as __namedExportsOrder };
