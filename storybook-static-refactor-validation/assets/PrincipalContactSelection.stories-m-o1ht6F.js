'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import { n as o, r as s } from './PrincipalContactSelection-CLGz4Flv.js';
var c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      t(),
      s(),
      (c = a()),
      ({ expect: l, userEvent: u } = __STORYBOOK_MODULE_TEST__),
      (d = r.meta({
        title: `Routes/Common/PrincipalContactSelection`,
        component: o,
        decorators: [i],
        parameters: {
          portal: { rhf: { defaultValues: { isPrincipalContact: `Yes` } } },
        },
        args: {
          legend: `Who is the main contact person for this request?`,
          name: `isPrincipalContact`,
          id: `q-isPrincipalContact`,
          optionIdPrefix: `isPrincipalContact`,
          currentContactDetails: (0, c.jsxs)(c.Fragment, {
            children: [
              `Dr Taylor Nguyen`,
              (0, c.jsx)(`br`, {}),
              `taylor.nguyen@example.gov.au`,
            ],
          }),
        },
      })),
      (f = d.story({
        play: async ({ canvas: e }) => {
          let t = e.getByRole(`radio`, { name: /Use my contact details/ }),
            n = e.getByRole(`radio`, { name: /A different contact person/ });
          (await l(t).toBeChecked(),
            await l(
              e.getByText(/taylor\.nguyen@example\.gov\.au/),
            ).toBeVisible(),
            await u.click(n),
            await l(n).toBeChecked(),
            await l(t).not.toBeChecked());
        },
      })),
      (p = [`SelectPrincipalContact`]),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvas
  }) => {
    const myContact = canvas.getByRole('radio', {
      name: /Use my contact details/
    });
    const differentContact = canvas.getByRole('radio', {
      name: /A different contact person/
    });
    await expect(myContact).toBeChecked();
    await expect(canvas.getByText(/taylor\\.nguyen@example\\.gov\\.au/)).toBeVisible();
    await userEvent.click(differentContact);
    await expect(differentContact).toBeChecked();
    await expect(myContact).not.toBeChecked();
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
m();
export { f as SelectPrincipalContact, p as __namedExportsOrder };
