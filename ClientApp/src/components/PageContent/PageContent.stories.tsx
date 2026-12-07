import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import PageContent from './index';

const meta = preview.meta({
  title: 'Components/Page Content',
  component: PageContent,
});

export const Example = meta.story({
  args: {
    children: <h1>Page content example</h1>,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Page content example' }),
    ).toBeVisible();
  },
});
