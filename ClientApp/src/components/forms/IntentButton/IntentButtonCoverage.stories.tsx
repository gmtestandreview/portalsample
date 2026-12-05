import preview from '../../../../../.storybook/preview';
import { expect, fn, userEvent } from 'storybook/test';
import IntentButton from '.';

const meta = preview.meta({ component: IntentButton, tags: ['!autodocs'] });

export const UsesRenderFunctionChildren = meta.story({
  args: {
    onClick: fn(),
    testId: 'custom-intent',
    label: 'Fallback',
    className: '',
  },
  render: (args) => (
    <IntentButton {...args}>
      {(onClick) => (
        <button type='button' onClick={onClick}>
          Custom intent
        </button>
      )}
    </IntentButton>
  ),
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Custom intent' }),
    );
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

export const EmptyChildrenUsesFallbackLabel = meta.story({
  args: {
    children: '',
    onClick: fn(),
    testId: 'fallback-intent',
    label: 'Save changes',
    className: '',
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Save changes' }),
    ).toBeVisible();
  },
});
