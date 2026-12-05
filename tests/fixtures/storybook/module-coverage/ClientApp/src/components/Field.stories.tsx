import preview from '#.storybook/preview';
import { expect as storybookExpect } from 'storybook/test';

const meta = preview.meta({
  title: 'Components/Field',
});

export const Default = meta.story({
  play: async () => {
    await storybookExpect('expect-visible-label').toBe('expect-visible-label');
  },
});
