import preview from '../../../../../.storybook/preview';
import { expect, fn, screen, waitFor, within } from 'storybook/test';
import { Link, Route, Routes } from 'react-router';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import UnsavedChangesPrompt from './UnsavedChangesPrompt';

const LeaveForm = ({
  onProceed,
}: {
  readonly onProceed?: (() => void) | undefined;
}) => (
  <Routes>
    <Route
      path='/create-contact/'
      element={
        <>
          <UnsavedChangesPrompt
            path='/create-contact/'
            isDirty
            isValid
            submitCount={0}
            onProceed={onProceed}
          />
          <Link to='/destination'>Leave contact form</Link>
        </>
      }
    />
    <Route path='/destination' element={<p>Destination reached</p>} />
  </Routes>
);

const LeaveWithoutProceedCallback = () => (
  <Routes>
    <Route
      path='/form'
      element={
        <>
          <UnsavedChangesPrompt path='/form' isDirty isValid submitCount={0} />
          <Link to='/destination'>Leave form</Link>
        </>
      }
    />
    <Route path='/destination' element={<p>Destination reached</p>} />
  </Routes>
);

const meta = preview.meta({
  title: 'Forms/UnsavedFormPrompt/Coverage',
  component: UnsavedChangesPrompt,
  decorators: [withPortalProviders],
  args: { isDirty: true, isValid: true, submitCount: 0 },
  parameters: {
    portal: { initialEntries: ['/create-contact/'] },
    docs: {
      description: {
        component:
          'Covers the account contact form copy and confirmed navigation callback.',
      },
    },
  },
});

export const CreateContactLogoutCopy = meta.story({
  args: { onProceed: fn() },
  render: (args) => <LeaveForm onProceed={args.onProceed} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('link', { name: 'Leave contact form' }),
    );
    const dialog = await screen.findByRole('dialog', {
      name: 'Are you sure you want to log out?',
    });
    await waitFor(() =>
      expect(
        within(dialog).getByRole('button', { name: 'Yes, logout' }),
      ).toBeVisible(),
    );
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Yes, logout' }),
    );
    await expect(args.onProceed).toHaveBeenCalledTimes(1);
    await expect(
      canvas.findByText('Destination reached'),
    ).resolves.toBeVisible();
  },
});

export const DefaultPromptWithoutProceedCallback = meta.story({
  parameters: { portal: { initialEntries: ['/form'] } },
  render: () => <LeaveWithoutProceedCallback />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: 'Leave form' }));
    const dialog = await screen.findByRole('dialog', {
      name: 'Unsaved changes',
    });
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Discard changes' }),
    );
    await expect(
      canvas.findByText('Destination reached'),
    ).resolves.toBeVisible();
  },
});
