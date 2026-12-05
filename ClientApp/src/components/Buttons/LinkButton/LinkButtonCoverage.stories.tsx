import preview from '../../../../../.storybook/preview';
import { expect } from 'storybook/test';
import LinkButton from './index';

const meta = preview.meta({ component: LinkButton, tags: ['!autodocs'] });

export const OmitsNavigationWithoutDestination = meta.story({
  args: { as: 'Link', children: 'Unavailable destination' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Unavailable destination')).toBeVisible();
    await expect(
      canvas.getByRole('link', { name: 'Unavailable destination' }),
    ).not.toHaveAttribute('href');
  },
});
