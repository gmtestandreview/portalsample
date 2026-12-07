import preview from '../../../../.storybook/preview';
import { expect, userEvent } from 'storybook/test';
import { withPortalProviders } from '../../storybook/storybookHarness';
import PrincipalContactSelection from './PrincipalContactSelection';

const meta = preview.meta({
  title: 'Routes/Common/PrincipalContactSelection',
  component: PrincipalContactSelection,
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      rhf: { defaultValues: { isPrincipalContact: 'Yes' } },
    },
  },
  args: {
    legend: 'Who is the main contact person for this request?',
    name: 'isPrincipalContact',
    id: 'q-isPrincipalContact',
    optionIdPrefix: 'isPrincipalContact',
    currentContactDetails: (
      <>
        Dr Taylor Nguyen
        <br />
        taylor.nguyen@example.gov.au
      </>
    ),
  },
});

export const SelectPrincipalContact = meta.story({
  play: async ({ canvas }) => {
    const myContact = canvas.getByRole('radio', {
      name: /Use my contact details/,
    });
    const differentContact = canvas.getByRole('radio', {
      name: /A different contact person/,
    });

    await expect(myContact).toBeChecked();
    await expect(
      canvas.getByText(/taylor\.nguyen@example\.gov\.au/),
    ).toBeVisible();

    await userEvent.click(differentContact);

    await expect(differentContact).toBeChecked();
    await expect(myContact).not.toBeChecked();
  },
});
