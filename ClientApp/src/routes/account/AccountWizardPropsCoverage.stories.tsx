import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import type { AccountInfo } from '@azure/msal-browser';
import { Title, type GetAccountValuesDto } from '../../api/web-api-client';
import {
  createAccountDetailsHidingFields,
  createEmptyAccountValues,
  requireAccount,
} from './accountWizardProps';

const account = {
  homeAccountId: 'storybook-account',
  environment: 'login.microsoftonline.com',
  tenantId: 'storybook-tenant',
  username: 'taylor.nguyen@example.com',
  localAccountId: 'storybook-account',
} satisfies AccountInfo;

const meta = preview.meta({
  component: () => <p>Account wizard defaults and visibility rules.</p>,
});

export const AccountWizardProps = meta.story({
  play: async () => {
    const values = createEmptyAccountValues();
    const hidingFields = createAccountDetailsHidingFields(
      (accountValues) => accountValues.isDefaultOrganisation === true,
    );
    const defaultOrganisationValues: GetAccountValuesDto = {
      isDefaultOrganisation: true,
      postalAddressSameAsStreetAddress: true,
      contact: { title: Title.Other },
    };
    const separateOrganisationValues: GetAccountValuesDto = {
      isDefaultOrganisation: false,
      postalAddressSameAsStreetAddress: false,
      contact: { title: Title.Dr },
    };

    requireAccount([account], 'An account is required.');

    await expect(values.id).toBe('');
    await expect(
      hidingFields.isDefaultOrganisation(defaultOrganisationValues),
    ).toBe(true);
    await expect(hidingFields.postalAddress(defaultOrganisationValues)).toBe(
      true,
    );
    await expect(
      hidingFields.contact.titleOther(defaultOrganisationValues),
    ).toBe(false);
    await expect(
      hidingFields.isDefaultOrganisation(separateOrganisationValues),
    ).toBe(false);
    await expect(hidingFields.postalAddress(separateOrganisationValues)).toBe(
      false,
    );
    await expect(
      hidingFields.contact.titleOther(separateOrganisationValues),
    ).toBe(true);
    await expect(() => {
      requireAccount([], 'An account is required.');
    }).toThrow('An account is required.');
  },
});
