import preview from '../../../../../.storybook/preview';
import { expect, fn, userEvent } from 'storybook/test';
import { useLocation } from 'react-router';
import FormBanner from '.';

const meta = preview.meta({ component: FormBanner, tags: ['!autodocs'] });

const LocationPath = () => {
  const { pathname } = useLocation();
  return <output>{pathname}</output>;
};

export const CallsDiscardHandlerBeforeNavigation = meta.story({
  args: {
    title: 'Account details',
    discard: { onDiscard: fn(), locationOnDiscard: '/dashboard' },
  },
  render: (args) => (
    <>
      <FormBanner {...args} />
      <LocationPath />
    </>
  ),
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle navigation' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Discard changes' }),
    );
    await expect(args.discard?.onDiscard).toHaveBeenCalledTimes(1);
    await expect(canvas.getByText('/dashboard')).toBeVisible();
  },
});
