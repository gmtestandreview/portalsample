import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import ProgressBar from './ProgressBar';

const meta = preview.meta({ component: ProgressBar, tags: ['!autodocs'] });

export const DefaultsNonFiniteProgress = meta.story({
  render: () => <ProgressBar percent={Number.NaN} status='   ' />,
  play: async ({ canvas }) => {
    const progress = canvas.getByRole('progressbar', {
      name: 'Upload progress',
    });
    await expect(progress).toHaveProperty('value', 0);
  },
});
