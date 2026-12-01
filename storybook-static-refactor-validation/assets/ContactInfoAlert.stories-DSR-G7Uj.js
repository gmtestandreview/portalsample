'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { n as t, r as n } from './iframe-CffCyD2k.js';
import { g as r } from './react-runtime-CRRwjgl8.js';
import { n as i, t as a } from './ContactInfoAlert-C0Wgtf_9.js';
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      (o = r()),
      ({ expect: s } = __STORYBOOK_MODULE_TEST__),
      (c = n.meta({ title: `Routes/Common/ContactInfoAlert`, component: a })),
      (l = c.story({
        args: {
          children: (0, o.jsxs)(o.Fragment, {
            children: [
              (0, o.jsx)(`p`, {
                className: `mb-0`,
                children: (0, o.jsx)(`strong`, {
                  children: `Important information`,
                }),
              }),
              (0, o.jsx)(`p`, {
                children: `Your contact details are saved for future portal requests.`,
              }),
            ],
          }),
        },
        play: async ({ canvas: e }) => {
          (await s(e.getByRole(`status`)).toBeVisible(),
            await s(e.getByText(`Important information`)).toBeVisible(),
            await s(
              e.getByText(
                `Your contact details are saved for future portal requests.`,
              ),
            ).toBeVisible());
        },
      })),
      (u = [`ContactDetails`]),
      (l.input.parameters = {
        ...l.input.parameters,
        docs: {
          ...l.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    children: <>\r
        <p className='mb-0'>\r
          <strong>Important information</strong>\r
        </p>\r
        <p>Your contact details are saved for future portal requests.</p>\r
      </>
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('status')).toBeVisible();
    await expect(canvas.getByText('Important information')).toBeVisible();
    await expect(canvas.getByText('Your contact details are saved for future portal requests.')).toBeVisible();
  }
})`,
            ...l.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
d();
export { l as ContactDetails, u as __namedExportsOrder };
