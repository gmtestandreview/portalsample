'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './Footer-DEoxhGYF.js';
var s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (n(),
      a(),
      t(),
      ({
        expect: s,
        screen: c,
        userEvent: l,
        waitFor: u,
        within: d,
      } = __STORYBOOK_MODULE_TEST__),
      (f = r.meta({
        title: `Components/Footer`,
        component: o,
        decorators: [i],
        parameters: { layout: `fullscreen` },
      })),
      (p = f.story({
        play: async ({ canvasElement: e }) => {
          let t = d(e),
            n =
              e.querySelector(`footer`) ??
              e.querySelector(`[role="contentinfo"]`);
          await s(n).toBeTruthy();
          let r = t.getAllByRole(`button`).map((e) => {
            let t = e.getAttribute(`aria-label`) ?? e.textContent.trim();
            return s(t).toBeTruthy();
          });
          await Promise.all(r);
        },
      })),
      (m = f.story({
        play: async () => {
          let e = l.setup(),
            t = c.getByTestId(`open-termsofuse-button`);
          await e.click(t);
          let n = await c.findByRole(`heading`, {
            name: /portal terms of use/i,
          });
          (await u(() => s(n).toBeVisible()),
            await e.click(c.getByTestId(`close-button`)),
            await u(() =>
              s(
                c.queryByRole(`heading`, { name: /portal terms of use/i }),
              ).not.toBeInTheDocument(),
            ));
        },
      })),
      (h = f.story({
        play: async () => {
          let e = l.setup();
          await e.click(c.getByTestId(`open-privacy-button`));
          let t = await c.findByRole(`heading`, {
            name: /privacy collection statement/i,
          });
          (await u(() => s(t).toBeVisible()),
            await e.click(c.getByTestId(`close-button`)),
            await u(() =>
              s(
                c.queryByRole(`heading`, {
                  name: /privacy collection statement/i,
                }),
              ).not.toBeInTheDocument(),
            ));
        },
      })),
      (g = f.story({
        play: async () => {
          let e = l.setup();
          (await s(c.getByTestId(`open-accessibility-button`)).toBeVisible(),
            await e.click(c.getByTestId(`open-accessibility-button`)));
          let t = await c.findByRole(`heading`, { name: /accessibility/i });
          (await u(() => s(t).toBeVisible()),
            await e.click(c.getByTestId(`close-button`)),
            await u(() =>
              s(
                c.queryByRole(`heading`, { name: /accessibility/i }),
              ).not.toBeInTheDocument(),
            ));
        },
      })),
      (_ = [
        `Default`,
        `TermsModalOpen`,
        `PrivacyModalOpen`,
        `AccessibilityModalOpen`,
      ]),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // Footer renders a contentinfo (footer) landmark
    const footer = canvasElement.querySelector('footer') ?? canvasElement.querySelector('[role="contentinfo"]');
    await expect(footer).toBeTruthy();

    // All footer trigger buttons are accessible — they have visible text or aria-label
    const footerBtns = canvas.getAllByRole('button');
    const labelAssertions = footerBtns.map(btn => {
      const label = btn.getAttribute('aria-label') ?? btn.textContent.trim();
      return expect(label).toBeTruthy();
    });
    await Promise.all(labelAssertions);
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async () => {
    const user = userEvent.setup();
    const triggerBtn = screen.getByTestId('open-termsofuse-button');
    await user.click(triggerBtn);
    const modalTitle = await screen.findByRole('heading', {
      name: /portal terms of use/i
    });
    await waitFor(() => expect(modalTitle).toBeVisible());
    await user.click(screen.getByTestId('close-button'));
    await waitFor(() => expect(screen.queryByRole('heading', {
      name: /portal terms of use/i
    })).not.toBeInTheDocument());
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async () => {
    const user = userEvent.setup();
    await user.click(screen.getByTestId('open-privacy-button'));
    const modalTitle = await screen.findByRole('heading', {
      name: /privacy collection statement/i
    });
    await waitFor(() => expect(modalTitle).toBeVisible());
    await user.click(screen.getByTestId('close-button'));
    await waitFor(() => expect(screen.queryByRole('heading', {
      name: /privacy collection statement/i
    })).not.toBeInTheDocument());
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }),
      (g.input.parameters = {
        ...g.input.parameters,
        docs: {
          ...g.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async () => {
    const user = userEvent.setup();
    await expect(screen.getByTestId('open-accessibility-button')).toBeVisible();
    await user.click(screen.getByTestId('open-accessibility-button'));
    const modalTitle = await screen.findByRole('heading', {
      name: /accessibility/i
    });
    await waitFor(() => expect(modalTitle).toBeVisible());
    await user.click(screen.getByTestId('close-button'));
    await waitFor(() => expect(screen.queryByRole('heading', {
      name: /accessibility/i
    })).not.toBeInTheDocument());
  }
})`,
            ...g.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
v();
export {
  g as AccessibilityModalOpen,
  p as Default,
  h as PrivacyModalOpen,
  m as TermsModalOpen,
  _ as __namedExportsOrder,
};
