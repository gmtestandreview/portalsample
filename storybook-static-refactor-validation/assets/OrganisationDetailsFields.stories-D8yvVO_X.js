'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './OrganisationDetailsFields-DEmSy5NH.js';
var s, c, l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      t(),
      a(),
      ({ expect: s } = __STORYBOOK_MODULE_TEST__),
      (c = r.meta({
        title: `Routes/Account/OrganisationDetailsFields`,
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
      (l = c.story({
        args: {
          streetAddressPlaceholder: `Enter the main business address`,
          postalAddressPlaceholder: `Enter the main business postal address`,
        },
        play: async ({ canvas: e }) => {
          (await s(
            e.getByPlaceholderText(`Enter the main business address`),
          ).toBeInTheDocument(),
            await s(
              e.getByPlaceholderText(`Enter the main business postal address`),
            ).toBeInTheDocument());
        },
      })),
      (u = c.story({
        args: {
          streetAddressPlaceholder: `Start typing the main business address`,
          postalAddressPlaceholder: `Start typing the main business postal address`,
        },
        play: async ({ canvas: e }) => {
          (await s(
            e.getByPlaceholderText(`Start typing the main business address`),
          ).toBeInTheDocument(),
            await s(
              e.getByPlaceholderText(
                `Start typing the main business postal address`,
              ),
            ).toBeInTheDocument());
        },
      })),
      (d = [`AccountSetupPrompts`, `OrganisationPrompts`]),
      (l.input.parameters = {
        ...l.input.parameters,
        docs: {
          ...l.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    streetAddressPlaceholder: 'Enter the main business address',
    postalAddressPlaceholder: 'Enter the main business postal address'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByPlaceholderText('Enter the main business address')).toBeInTheDocument();
    await expect(canvas.getByPlaceholderText('Enter the main business postal address')).toBeInTheDocument();
  }
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    streetAddressPlaceholder: 'Start typing the main business address',
    postalAddressPlaceholder: 'Start typing the main business postal address'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByPlaceholderText('Start typing the main business address')).toBeInTheDocument();
    await expect(canvas.getByPlaceholderText('Start typing the main business postal address')).toBeInTheDocument();
  }
})`,
            ...u.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
f();
export {
  l as AccountSetupPrompts,
  u as OrganisationPrompts,
  d as __namedExportsOrder,
};
