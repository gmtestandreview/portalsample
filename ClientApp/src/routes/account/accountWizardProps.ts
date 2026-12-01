import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { AccountsClient, Title } from '../../api/web-api-client';
import type {
  AccountDto,
  GetAccountDto,
  GetAccountValuesDto,
} from '../../api/web-api-client';
import { silentRequestFor } from '../../authentication/silentRequest';
import type { WizardFormStepValues } from '../../components/forms/WizardForm/types';
import type { InitialValue } from '../../types';

export const requireAccount = (accounts: AccountInfo[], message: string) => {
  if (accounts.length === 0) {
    throw new Error(message);
  }
};

export const createAuthenticatedAccountsClient = async (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
) => {
  const client = new AccountsClient();
  const tokenResult = await instance.acquireTokenSilent(
    silentRequestFor(accounts[0]),
  );
  client.setAuthToken(tokenResult.accessToken);

  return { client, accessToken: tokenResult.accessToken };
};

export const saveAccountDetails = async (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  values: AccountDto,
  abortSignal?: AbortSignal,
) => {
  const { client } = await createAuthenticatedAccountsClient(
    accounts,
    instance,
  );
  await client.completeAccountDetails(
    {
      // formId: 0,
      formStep: {
        ...values,
      },
      // Interim fix for address lookup update: selecting an autosuggest value
      // may not mark the form dirty until another control is blurred.
      // isDirty: true,
    },
    abortSignal,
  );
};

type LoadAccountValues = (
  client: AccountsClient,
  abortSignal?: AbortSignal,
) => Promise<GetAccountDto>;

export const loadAccountWizardStepValues =
  (
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    loadValues: LoadAccountValues,
    noAccountMessage: string,
  ) =>
  async (
    abortSignal?: AbortSignal,
  ): Promise<WizardFormStepValues<GetAccountValuesDto>> => {
    requireAccount(accounts, noAccountMessage);

    const { client } = await createAuthenticatedAccountsClient(
      accounts,
      instance,
    );
    const accountDetails = await loadValues(client, abortSignal);

    return { stepValues: { ...accountDetails.stepValues } };
  };

export const createEmptyAccountValues =
  (): InitialValue<GetAccountValuesDto> => ({
    id: '',
    abn: '',
    branchOrLocationName: '',
    isDefaultOrganisation: undefined,
    businessWebsiteAddress: '',
    businessEmailAddress: '',
    contact: {},
    streetAddress: {},
    postalAddressSameAsStreetAddress: undefined,
    postalAddress: {},
    timestamp: '',
  });

export const createAccountDetailsHidingFields = (
  hideDefaultOrganisation: (values: GetAccountValuesDto) => boolean,
) => ({
  isDefaultOrganisation: hideDefaultOrganisation,
  postalAddress: (values: GetAccountValuesDto) =>
    values.postalAddressSameAsStreetAddress === true,
  contact: {
    titleOther: (values: GetAccountValuesDto) =>
      values.contact?.title !== Title.Other,
  },
});
