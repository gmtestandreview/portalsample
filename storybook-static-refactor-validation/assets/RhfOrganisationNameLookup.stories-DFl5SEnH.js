'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { S as t, b as n, n as r, r as i, y as a } from './iframe-CffCyD2k.js';
import { g as o } from './react-runtime-CRRwjgl8.js';
import { n as s, t as c } from './RhfOrganisationNameLookup-CCNLK7oG.js';
var l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (r(),
      n(),
      s(),
      (l = o()),
      ({ expect: u, screen: d, userEvent: f } = __STORYBOOK_MODULE_TEST__),
      (p = (e) => {
        let n = t({
          defaultValues: {
            businessOrTradingName: ``,
            orgNameOptions: [
              { tradingName: `Acme Instruments` },
              { tradingName: `Acme Measurement Services` },
            ],
          },
        });
        return (0, l.jsx)(a, {
          ...n,
          children: (0, l.jsx)(`form`, { children: (0, l.jsx)(c, { ...e }) }),
        });
      }),
      (m = i.meta({
        title: `Components/Inputs/RhfOrganisationNameLookup`,
        component: c,
        render: (e) => (0, l.jsx)(p, { ...e }),
        args: {
          name: `businessOrTradingName`,
          label: `Business or trading name`,
          placeholder: `Enter the business or trading name`,
          optionsFieldName: `tradingName`,
        },
      })),
      (h = m.story({
        play: async () => {
          let e = d.getByRole(`combobox`, { name: `Business or trading name` });
          await f.type(e, `Acme`);
          let t = await d.findByRole(`option`, { name: /Acme Instruments/ });
          (await u(t).toBeVisible(),
            await f.click(t),
            await u(e).toHaveValue(`Acme Instruments`));
        },
      })),
      (g = [`Default`]),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async () => {
    const input = screen.getByRole('combobox', {
      name: 'Business or trading name'
    });
    await userEvent.type(input, 'Acme');
    const firstSuggestion = await screen.findByRole('option', {
      name: /Acme Instruments/
    });
    await expect(firstSuggestion).toBeVisible();
    await userEvent.click(firstSuggestion);
    await expect(input).toHaveValue('Acme Instruments');
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
_();
export { h as Default, g as __namedExportsOrder };
