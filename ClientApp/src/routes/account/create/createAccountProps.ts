import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import type {
  AccountDto,
  GetAccountValuesDto,
  FormStepStatusDto,
} from '../../../api/web-api-client';
import type { WizardStepProps } from '../../../components/forms/WizardForm/types';
import accountSubmitValidation from '../validation';
import type { AccountContextState } from '../../../authentication/accountContext';
import {
  createAccountDetailsHidingFields,
  createEmptyAccountValues,
  loadAccountWizardStepValues,
  requireAccount,
  saveAccountDetails,
} from '../accountWizardProps';
import {
  discardToSignOut,
  redirectHomeOnPreconditionFailed,
} from '../../common/accountContactWizardProps';

const loadAccountDetails = (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
) =>
  loadAccountWizardStepValues(
    accounts,
    instance,
    (client, abortSignal) => client.getNewAccountDetails(abortSignal),
    'There was an error retrieving your organisation and contact details.',
  );

const completeAccountDetails =
  (
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    accountContext: AccountContextState | null,
  ) =>
  async (values: AccountDto, _isDirty: boolean, abortSignal?: AbortSignal) => {
    requireAccount(
      accounts,
      'There was an error saving your organisation and contact details.',
    );
    await saveAccountDetails(accounts, instance, values, abortSignal);
    accountContext?.setOrganisationAndBranch(
      values.name ?? '',
      values.businessOrTradingName ?? '',
      values.branchOrLocationName ?? '',
    );
    accountContext?.setCompleted();
  };

const createAccountProps = (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  statuses: FormStepStatusDto[],
  accountContext: AccountContextState | null,
): WizardStepProps<GetAccountValuesDto> => ({
  initialValues: createEmptyAccountValues(),
  stepStatuses: statuses,
  loadStepValues: loadAccountDetails(accounts, instance),
  location: '/',
  title: 'Organisation',
  hidingFields: createAccountDetailsHidingFields(
    (values) => values.isDefaultOrganisation === true,
  ),
  validateHard: accountSubmitValidation,
  onSaveAndNext: completeAccountDetails(accounts, instance, accountContext),
  bannerTitle: 'Create portal account',
  discard: discardToSignOut,
  getRedirectionLocationOnError: redirectHomeOnPreconditionFailed,
});

export default createAccountProps;
