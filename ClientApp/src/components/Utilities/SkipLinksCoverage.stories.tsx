import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import SkipLinks from './skipLinks';

const meta = preview.meta({ component: SkipLinks, tags: ['!autodocs'] });

export const UsesDefaultHeadingWhenDocumentTitleIsEmpty = meta.story({
  beforeEach: () => {
    const previousTitle = document.title;
    document.title = '';
    return () => {
      document.title = previousTitle;
    };
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('NMI Services portal')).toBeInTheDocument();
  },
});
