import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import VisibilityTrimmed from './visibilityTrimmed';

const meta = preview.meta({ component: VisibilityTrimmed });

export const VisibleContent = meta.story({
  args: { isVisible: true, children: <p>Visible account content</p> },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Visible account content')).toBeVisible();
  },
});

export const HiddenContent = meta.story({
  args: { isVisible: false, children: <p>Hidden account content</p> },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Hidden account content')).toBeNull();
  },
});
