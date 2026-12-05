import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import Root, { HydrateFallback } from './root';

const RootBoundaryHarness = () => (
  <>
    <Root />
    <p>Root module is active inside Storybook routing.</p>
  </>
);

const meta = preview.meta({ component: RootBoundaryHarness });

export const RendersRootBoundary = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Root module is active inside Storybook routing.'),
    ).toBeVisible();
  },
});

export const ShowsHydrationFallback = meta.story({
  render: () => <HydrateFallback />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});
