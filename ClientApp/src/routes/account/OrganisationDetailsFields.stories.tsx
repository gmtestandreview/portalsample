import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { withPortalProviders } from '../../storybook/storybookHarness';
import OrganisationDetailsFields from './OrganisationDetailsFields';

const meta = preview.meta({
  title: 'Routes/Account/OrganisationDetailsFields',
  component: OrganisationDetailsFields,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      rhf: {
        defaultValues: {
          name: 'Acme Metrology Pty Ltd',
          abn: '12345678901',
          businessOrTradingName: 'Acme Metrology',
          branchOrLocationName: '',
          isDefaultOrganisation: false,
          businessWebsiteAddress: '',
          streetAddress: '',
          postalAddressSameAsStreetAddress: true,
          postalAddress: '',
        },
      },
    },
  },
});

export const AccountSetupPrompts = meta.story({
  args: {
    streetAddressPlaceholder: 'Enter the main business address',
    postalAddressPlaceholder: 'Enter the main business postal address',
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByPlaceholderText('Enter the main business address'),
    ).toBeInTheDocument();
    await expect(
      canvas.getByPlaceholderText('Enter the main business postal address'),
    ).toBeInTheDocument();
  },
});

export const OrganisationPrompts = meta.story({
  args: {
    streetAddressPlaceholder: 'Start typing the main business address',
    postalAddressPlaceholder: 'Start typing the main business postal address',
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByPlaceholderText('Start typing the main business address'),
    ).toBeInTheDocument();
    await expect(
      canvas.getByPlaceholderText(
        'Start typing the main business postal address',
      ),
    ).toBeInTheDocument();
  },
});
