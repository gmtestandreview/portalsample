import preview from '../../../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import DigitalIdentityButton from '.';

const observeLocation = fn();
const meta = preview.meta({ component: DigitalIdentityButton });

export const Default = meta.story({
  args: {
    children: 'Continue with Digital Identity',
    to: '/digital-identity',
  },
  parameters: {
    portal: {
      observeLocation,
    },
  },
  play: async ({ canvas, userEvent }) => {
    const link = await canvas.findByRole('link', {
      name: /continue with digital identity/i,
    });

    await userEvent.click(link);
    await expect(observeLocation).toHaveBeenCalledWith(
      expect.objectContaining({ pathname: '/digital-identity' }),
    );
  },
});

export const CustomClass = meta.story({
  args: {
    children: 'Continue with Digital Identity',
    className: 'fw-bold',
    to: '/digital-identity',
  },
});
