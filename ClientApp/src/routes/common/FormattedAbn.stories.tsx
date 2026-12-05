import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import FormattedAbn from './FormattedAbn';

const meta = preview.meta({
  title: 'Routes/Common/FormattedAbn',
  component: FormattedAbn,
});

export const SpacedAbn = meta.story({
  args: { value: '12345678901' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('ABN:')).toBeVisible();
    await expect(canvas.getByText('12 345 678 901')).toBeVisible();
  },
});

export const MissingAbn = meta.story({
  args: { value: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('ABN:')).toBeVisible();
    await expect(canvas.queryByText('undefined')).toBeNull();
  },
});
