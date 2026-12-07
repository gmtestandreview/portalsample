import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { UsersClient } from '../../../api/web-api-client';
import type {
  AccountDto,
  GetAccountValuesDto,
  FormStepStatusDto,
  ValidationProblemDetails,
  UserDto,
} from '../../../api/web-api-client';
import type { WizardStepProps } from '../../../components/forms/WizardForm/types';
import type { AccountContextState } from '../../../authentication/accountContext';
import { NotificationSeverity } from '../../../storage/types';
import { setBranchModalNotification } from '../../../storage/notification';
import { HttpStatusCode } from '../../../types';
import branchSubmitValidation from './validation';
import {
  createAccountDetailsHidingFields,
  createAuthenticatedAccountsClient,
  createEmptyAccountValues,
  loadAccountWizardStepValues,
} from '../accountWizardProps';
import {
  discardToHome,
  redirectHomeOnPreconditionFailed,
} from '../../common/accountContactWizardProps';

const loadAccountDetails = (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
) =>
  loadAccountWizardStepValues(
    accounts,
    instance,
    (client, abortSignal) => client.getBranchDetails(abortSignal),
    'There was an error retrieving your organisation and contact details.',
  );

const handleOrganisationUpdate = (
  values: AccountDto,
  accountContext: AccountContextState | null,
  user: UserDto,
) => {
  if (
    values.name !== undefined &&
    values.isDefaultOrganisation === true &&
    accountContext
  ) {
    accountContext.setOrganisationAndBranch(
      values.name,
      values.businessOrTradingName ?? '',
      values.branchOrLocationName ?? '',
    );
    accountContext.setDefaultOrganisationId(
      user.defaultOrganisationId,
      user.organisation?.crmGuid,
    );
  }
};

export const handleBranchSaveError = (
  error: unknown,
  onShowBranchSelector: () => void,
) => {
  const problemDetails = error as ValidationProblemDetails;
  if (problemDetails.status === HttpStatusCode.PreconditionFailed) {
    setBranchModalNotification({
      message:
        'This branch/location name already exists. Please enter a unique branch/location name.',
      severity: NotificationSeverity.Error,
    });
  } else {
    setBranchModalNotification({
      message: 'There was an error saving your branch/location details.',
      severity: NotificationSeverity.Error,
    });
  }
  onShowBranchSelector();
};

export const completeAccountDetails =
  (
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    accountContext: AccountContextState | null,
    onShowBranchSelector: () => void,
  ) =>
  async (values: AccountDto, _isDirty: boolean, abortSignal?: AbortSignal) => {
    if (accounts.length > 0) {
      try {
        const { client, accessToken } = await createAuthenticatedAccountsClient(
          accounts,
          instance,
        );
        await client.completeBranchAdd(
          {
            // formId: 0,
            formStep: {
              ...values,
            },
            // interim fix for address lookup update,
            // as using touched/setFieldTouched/setFieldValue doesn't seem to trigger
            // form isDirty for the autosuggest unless you blur another control after selection before submission
            // isDirty: true,
          },
          abortSignal,
        );
        const userClient = new UsersClient();
        userClient.setAuthToken(accessToken);
        const user = await userClient.signIn({});

        handleOrganisationUpdate(values, accountContext, user);

        setBranchModalNotification({
          message: 'Your branch/location details have been successfully saved.',
          severity: NotificationSeverity.Success,
        });
        onShowBranchSelector();
      } catch (error) {
        handleBranchSaveError(error, onShowBranchSelector);
      }
    } else {
      throw new Error(
        'There was an error saving your branch/location details.',
      );
    }
  };

const addBranchProps = (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  statuses: FormStepStatusDto[],
  accountContext: AccountContextState | null,
  onShowBranchSelector: () => void,
): WizardStepProps<GetAccountValuesDto> => ({
  initialValues: createEmptyAccountValues(),
  stepStatuses: statuses,
  loadStepValues: loadAccountDetails(accounts, instance),
  location: '/',
  title: 'Organisation',
  hidingFields: createAccountDetailsHidingFields(() => false),
  validateHard: branchSubmitValidation,
  onSaveAndNext: completeAccountDetails(
    accounts,
    instance,
    accountContext,
    onShowBranchSelector,
  ),
  bannerTitle: 'Add branch or location',
  discard: discardToHome,
  getRedirectionLocationOnError: redirectHomeOnPreconditionFailed,
});

export default addBranchProps;
