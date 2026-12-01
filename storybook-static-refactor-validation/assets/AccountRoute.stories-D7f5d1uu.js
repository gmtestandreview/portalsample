'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './accountDetails-BD7QfxpY.js';
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      t(),
      ({
        within: s,
        expect: c,
        userEvent: l,
        screen: u,
      } = __STORYBOOK_MODULE_TEST__),
      (d = r.meta({
        title: `Routes/Account/CreateAccountStep`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: {
            rhf: {
              defaultValues: {
                name: `Storybook Organisation`,
                abn: `12345678901`,
                businessOrTradingName: `Precision Testing`,
                tradingName: [`Precision Testing`],
                branchOrLocationName: `Sydney Laboratory`,
                branchName: [`Sydney Laboratory`],
                orgNameOptions: [
                  {
                    orgName: `Storybook Organisation`,
                    tradingName: `Precision Testing`,
                    branchName: `Sydney Laboratory`,
                  },
                ],
                isDefaultOrganisation: !0,
                businessWebsiteAddress: `https://example.com`,
                streetAddress: {},
                postalAddressSameAsStreetAddress: !0,
                postalAddress: {},
              },
            },
          },
        },
      })),
      (f = d.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e).getByLabelText(`Business or Trading name (optional)`);
          (await c(t).toHaveAccessibleName(
            `Business or Trading name (optional)`,
          ),
            await l.clear(t),
            await l.type(t, `Prec`),
            await c(
              await u.findByRole(`option`, { name: /Precision Testing/ }),
            ).toBeVisible());
          let n = u.getByRole(`listbox`);
          await c(s(n).queryAllByRole(`listitem`)).toHaveLength(0);
        },
      })),
      (p = [`OrganisationDetails`]),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const tradingName = canvas.getByLabelText('Business or Trading name (optional)');
    await expect(tradingName).toHaveAccessibleName('Business or Trading name (optional)');
    await userEvent.clear(tradingName);
    await userEvent.type(tradingName, 'Prec');

    // The lookup filters behind a 300ms debounce, so the suggestion is the settled state.
    // Without driving and awaiting it the debounce fired after the story had ended, which
    // is what left OrganisationNameLookup updating outside act - twice, once per instance
    // on this route.
    await expect(await screen.findByRole('option', {
      name: /Precision Testing/
    })).toBeVisible();

    // A listbox may only own \`option\` and \`group\` children. The "Did you mean?" heading
    // row sits inside the list, so it has to stay out of the accessibility tree; if it
    // is exposed as a listitem, axe reports aria-required-children and listitem, and the
    // list becomes unnavigable for a screen reader. Asserted here because the project's
    // a11y checks run in \`todo\` mode and never fail a build on their own.
    const suggestions = screen.getByRole('listbox');
    await expect(within(suggestions).queryAllByRole('listitem')).toHaveLength(0);
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
m();
export { f as OrganisationDetails, p as __namedExportsOrder };
