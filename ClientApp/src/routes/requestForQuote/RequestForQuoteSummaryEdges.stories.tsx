import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { YesNo } from '../../api/web-api-client';
import { withPortalProviders } from '../../storybook/storybookHarness';
import RfqOrganisationSummary from './summary/RfqOrganisationSummary';

const contact = {
  firstName: 'Taylor',
  lastName: 'Nguyen',
  email: 'taylor.nguyen@example.com',
};

const organisationValues = {
  organisationAndContact: {
    abn: '12345678901',
    name: 'Calibration Services Pty Ltd',
    businessOrTradingName: 'Calibration Services',
    branchOrLocationName: 'Sydney Laboratory',
    isPrincipalContact: YesNo.Yes,
    contact,
  },
  instrumentAndRequest: {},
};

const invalidPrincipalValues = {
  organisationAndContact: { ...organisationValues.organisationAndContact },
  instrumentAndRequest: {},
};
Reflect.set(
  invalidPrincipalValues.organisationAndContact,
  'isPrincipalContact',
  'Unexpected answer',
);

const organisationMeta = preview.meta({
  component: RfqOrganisationSummary,
  decorators: [withPortalProviders],
  args: {
    values: organisationValues,
    hidden: {},
  },
});

export const PrincipalContactDisplaysTheSignedInContact =
  organisationMeta.story({
    args: { currentContact: { name: 'Taylor Nguyen', email: contact.email } },
    play: async ({ canvas }) => {
      await expect(canvas.getByText(/Taylor Nguyen/)).toBeVisible();
      await expect(canvas.getByText(contact.email)).toBeVisible();
    },
  });

export const UnknownContactAnswerUsesFallbackAndHiddenDetailsStayHidden =
  organisationMeta.story({
    args: {
      values: invalidPrincipalValues,
      hidden: {
        organisationAndContact: { principalContactHide: () => true },
      },
      currentContact: { name: 'Taylor Nguyen', email: contact.email },
    },
    play: async ({ canvas }) => {
      await expect(canvas.getByText('No details added')).toBeVisible();
      await expect(canvas.queryByText(contact.email)).toBeNull();
    },
  });
