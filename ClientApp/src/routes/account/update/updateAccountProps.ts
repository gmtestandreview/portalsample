import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import type {
  AccountDto,
  GetAccountValuesDto,
  FormStepStatusDto,
  ValidationProblemDetails,
} from '../../../api/web-api-client';
import type { WizardStepProps } from '../../../components/forms/WizardForm/types';
import { setDashboardNotification } from '../../../storage/notification';
import { NotificationSeverity } from '../../../storage/types';
import type { AccountContextState } from '../../../authentication/accountContext';
import { HttpStatusCode } from '../../../types';
import organisationSubmitValidation from './validation';
import {
  createAccountDetailsHidingFields,
  createEmptyAccountValues,
  loadAccountWizardStepValues,
  requireAccount,
  saveAccountDetails,
} from '../accountWizardProps';
import {
  discardToHome,
  redirectHomeOnPreconditionFailed,
} from '../../common/accountContactWizardProps';

const loadAccountDetails = (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  accountId: number,
) =>
  loadAccountWizardStepValues(
    accounts,
    instance,
    (client, abortSignal) =>
      client.getAccountDetailsByOrgId(accountId, abortSignal),
    'There was an error retrieving your organisation details.',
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
      'There was an error saving your organisation details.',
    );
    try {
      await saveAccountDetails(accounts, instance, values, abortSignal);
      accountContext?.setCompleted();
      if (
        values.name !== undefined &&
        accountContext?.details?.defaultOrganisationId === values.id
      ) {
        const tradingName = values.businessOrTradingName ?? '';
        const branchName = values.branchOrLocationName ?? '';
        accountContext?.setOrganisationAndBranch(
          values.name,
          tradingName,
          branchName,
        );
      }
      setDashboardNotification({
        message: 'Your organisation details have been successfully updated.',
        severity: NotificationSeverity.Success,
      });
    } catch (error) {
      // A caught value can be anything, including undefined/null.
      const problemDetails = error as ValidationProblemDetails | undefined;
      if (problemDetails) {
        if (problemDetails.status === HttpStatusCode.PreconditionFailed) {
          setDashboardNotification({
            message:
              'This branch/location name already exists. Please enter a unique branch/location name.',
            severity: NotificationSeverity.Error,
          });
        } else {
          setDashboardNotification({
            message: 'There was an error saving your organisation.',
            severity: NotificationSeverity.Error,
          });
        }
      }
    }
  };

const updateAccountProps = (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  statuses: FormStepStatusDto[],
  accountContext: AccountContextState | null,
  accountId: number,
): WizardStepProps<GetAccountValuesDto> => ({
  initialValues: createEmptyAccountValues(),
  stepStatuses: statuses,
  loadStepValues: loadAccountDetails(accounts, instance, accountId),
  location: '/',
  title: 'Organisation',
  hidingFields: createAccountDetailsHidingFields(
    (values) => values.isDefaultOrganisation === true,
  ),
  validateHard: organisationSubmitValidation,
  onSaveAndNext: completeAccountDetails(accounts, instance, accountContext),
  bannerTitle: 'Manage organisation',
  discard: discardToHome,
  getRedirectionLocationOnError: redirectHomeOnPreconditionFailed,
});

export default updateAccountProps;
