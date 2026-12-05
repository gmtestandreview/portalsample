import preview from '../../../../../.storybook/preview';
import { expect } from 'storybook/test';
import LinkButton from './index';

const meta = preview.meta({ component: LinkButton });

export const PreservesPrefixedVariant = meta.story({
  args: {
    as: 'a',
    children: 'View details',
    href: '/details',
    variant: 'btn btn-secondary',
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: 'View details' }),
    ).toHaveClass('btn btn-secondary');
  },
});
