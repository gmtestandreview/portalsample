import { useMsal } from '@azure/msal-react';
import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import type { AccountDetails } from '../../authentication/accountContext';
import { withPortalProviders } from '../../storybook/storybookHarness';
import { ErrorType } from '../../components/forms/WizardForm/types';
import { createOrganisationAndContactCommonProps } from './organisationAndContactCommonProps';

const accountDetails: AccountDetails = {
  organisation: 'Example Organisation',
  trading: '',
  branch: '',
  homeAccountId: 'storybook-account',
  userAcceptedTermsOfUse: true,
  accountCreationCompleted: true,
  accountContactCompleted: true,
  currentTermsVersion: '1',
  organisationIsCompleted: true,
  isDefaultOrganisation: true,
  showBranchSelector: false,
};

const RedirectCallback = () => {
  const { accounts, instance } = useMsal();
  const props = createOrganisationAndContactCommonProps({
    id: 'contact-1',
    accounts,
    instance,
    accountDetails,
    bannerTitle: 'Organisation and contact',
    validateSoft: undefined,
    saveStep: () => () => undefined,
  });
  const location = props.getRedirectionLocationOnError?.(404, ErrorType.Load);

  return <p>{location}</p>;
};

const meta = preview.meta({
  component: RedirectCallback,
  decorators: [withPortalProviders],
});

export const ErrorCallbackRedirectsToNotFound = meta.story({
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('/not-found')).toBeVisible();
  },
});
