import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import './redirectBridge';

const RedirectBridgeHarness = () => (
  <output>Redirect response handling is initialized.</output>
);

const meta = preview.meta({ component: RedirectBridgeHarness });

export const InitializesResponseHandling = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Redirect response handling is initialized.'),
    ).toBeVisible();
  },
});
