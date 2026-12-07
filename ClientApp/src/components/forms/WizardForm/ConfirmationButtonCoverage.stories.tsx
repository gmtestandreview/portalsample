import preview from '../../../../../.storybook/preview';
import { expect, screen, waitFor, within } from 'storybook/test';
import type { userEvent } from 'storybook/test';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import RhfTextInput from '../../Inputs/RhfTextInput';
import RhfWizardForm from './RhfWizardForm';
import WizardStep from './WizardStep';
import type { ModalProps } from '../types';
import { FormStepStatus } from '../../../api/web-api-client';

const ConfirmationSurface = ({
  confirmation,
}: {
  readonly confirmation: ModalProps;
}) => (
  <RhfWizardForm
    locationOnCompletion='/dashboard'
    confirmationOnSubmission={confirmation}
    lastStepNextButtonTitle='Submit request'
  >
    <WizardStep<{ reference: string }>
      title='Review request'
      location='/step'
      initialValues={{ reference: '' }}
      stepStatuses={[{ status: FormStepStatus.NotStarted }]}
      loadStepValues={() => ({ stepValues: { reference: '' } })}
    >
      <RhfTextInput name='reference' label='Reference' />
    </WizardStep>
  </RhfWizardForm>
);

const meta = preview.meta({
  title: 'Forms/WizardForm/ConfirmationButtonCoverage',
  tags: ['!autodocs'],
  component: ConfirmationSurface,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: { initialEntries: ['/wizard/step'], routePath: '/wizard/*' },
  },
});

type PlayUser = ReturnType<typeof userEvent.setup>;

const openConfirmation = async (
  canvas: Pick<typeof screen, 'getByRole'>,
  user: PlayUser,
) => {
  await user.click(canvas.getByRole('button', { name: 'Submit request' }));
  const dialog = await screen.findByRole('dialog');
  await waitFor(() => expect(dialog).toBeVisible());
  return dialog;
};

export const EmptyConfirmationUsesDefaultLabels = meta.story({
  args: { confirmation: {} },
  play: async ({ canvas, userEvent }) => {
    const dialog = await openConfirmation(canvas, userEvent);
    await expect(dialog).toBeVisible();
    await expect(
      within(dialog).getByRole('button', { name: 'No' }),
    ).toBeVisible();
    await expect(
      within(dialog).getByRole('button', { name: 'Yes' }),
    ).toBeVisible();
    await userEvent.click(within(dialog).getByRole('button', { name: 'No' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  },
});

export const LegacyConfirmationTextAndLabels = meta.story({
  args: {
    confirmation: {
      titleText: 'Confirm request',
      bodyText: 'Submit this request now?',
      noButtonTitle: 'Review again',
      yesButtonTitle: 'Submit now',
    },
  },
  play: async ({ canvas, userEvent }) => {
    const dialog = await openConfirmation(canvas, userEvent);
    await expect(
      within(dialog).getByRole('heading', { name: 'Confirm request' }),
    ).toBeVisible();
    await expect(
      within(dialog).getByText('Submit this request now?'),
    ).toBeVisible();
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Review again' }),
    );
  },
});

export const ModalConfirmationText = meta.story({
  args: {
    confirmation: {
      modalTitle: 'Final confirmation',
      modalBodyText: 'This is the final review before submission.',
    },
  },
  play: async ({ canvas, userEvent }) => {
    const dialog = await openConfirmation(canvas, userEvent);
    await expect(
      within(dialog).getByRole('heading', { name: 'Final confirmation' }),
    ).toBeVisible();
    await expect(
      within(dialog).getByText('This is the final review before submission.'),
    ).toBeVisible();
    await userEvent.click(within(dialog).getByRole('button', { name: 'No' }));
  },
});
