import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { withPortalProviders } from '../../storybook/storybookHarness';
import OrganisationAndContact from './organisationAndContact';

/**
 * `OrganisationAndContact` is the organisation/contact step of the type-approval wizard.
 * It captures the organisation type, name and authorised agent, plus the application's
 * main contact. Every field is form-bound under the step `name` prefix, so the story
 * provides a matching initial-values context.
 */
const meta = preview.meta({
  title: 'Routes/TypeApproval/OrganisationAndContact',
  component: OrganisationAndContact,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/ta/PA-1/organisation-details'],
      rhf: {
        defaultValues: {
          sourceReferenceId: '',
          organisationAndContact: {
            organisationType: '',
            name: '',
          },
        },
      },
    },
  },
  args: {
    name: 'organisationAndContact',
    isSummary: false,
  },
});

export const EditStep = meta.story({
  play: async ({ canvas }) => {
    const organisationName = await canvas.findByLabelText(/organisation name/i);

    await expect(
      await canvas.findByText('Organisation type'),
    ).toBeInTheDocument();
    await expect(organisationName).toBeInTheDocument();
  },
});

export const SummaryStep = meta.story({
  args: { isSummary: true },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          sourceReferenceId: '',
          organisationAndContact: {
            isManufacturer: 'Yes',
            isPrincipalContact: 'Yes',
            isPrincipalInvoiceContact: 'Yes',
            name: 'Example Instruments',
          },
        },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Organisation type')).toBeVisible();
    await expect(
      canvas.getByRole('heading', { name: 'Contact' }),
    ).toBeVisible();
    await expect(canvas.queryByText('Contact information')).toBeNull();
  },
});
