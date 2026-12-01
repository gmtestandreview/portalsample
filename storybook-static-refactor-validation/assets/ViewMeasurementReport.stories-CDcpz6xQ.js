'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './ViewMeasurementReport-xHN5q9jd.js';
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      t(),
      a(),
      ({
        within: s,
        expect: c,
        fn: l,
        userEvent: u,
        waitFor: d,
      } = __STORYBOOK_MODULE_TEST__),
      (f = r.meta({
        title: `Components/Utilities/ViewMeasurementReport`,
        component: o,
        decorators: [i],
        parameters: { layout: `padded` },
        args: {
          text: `View measurement report`,
          quotationData: { crmQuoteRequestId: `QR-100245` },
          setFileError: l(),
          setIsLoading: l(),
        },
      })),
      (p = f.story({
        play: async ({ canvasElement: e, args: t }) => {
          let n = s(e),
            r = await n.findByRole(`button`, {
              name: `View measurement report`,
            });
          (await c(r).toBeVisible(),
            await c(r).toHaveAccessibleName(`View measurement report`),
            await c(
              n.getByText(
                /Requires Acrobat PDF reader - PDF file size 2\.00Kb/,
              ),
            ).toBeVisible(),
            await u.click(r),
            await d(() => c(t.setIsLoading).toHaveBeenCalledWith(!1)),
            await c(t.setFileError).toHaveBeenLastCalledWith(!1));
        },
      })),
      (m = [`Default`]),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', {
      name: 'View measurement report'
    });
    await expect(button).toBeVisible();
    await expect(button).toHaveAccessibleName('View measurement report');
    await expect(canvas.getByText(/Requires Acrobat PDF reader - PDF file size 2\\.00Kb/)).toBeVisible();
    await userEvent.click(button);
    await waitFor(() => expect(args.setIsLoading).toHaveBeenCalledWith(false));
    await expect(args.setFileError).toHaveBeenLastCalledWith(false);
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
h();
export { p as Default, m as __namedExportsOrder };
