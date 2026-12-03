import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { ContactClient, Title } from '../../api/web-api-client';
import type {
  ContactFormStep,
  FormStepStatusDto,
  ValidationProblemDetails,
} from '../../api/web-api-client';
import { silentRequestFor } from '../../authentication/silentRequest';
import { HttpStatusCode } from '../../types';
import { setDashboardNotification } from '../../storage/notification';
import { NotificationSeverity } from '../../storage/types';
import type { AccountContextState } from '../../authentication/accountContext';
import { ErrorType } from '../../components/forms/WizardForm/types';
import type { WizardStepProps } from '../../components/forms/WizardForm/types';
import { redirectHomeOnPreconditionFailed } from '../common/accountContactWizardProps';
import contactSubmitValidation from './validation';

type ContactWizardStepOptions = Required<
  Pick<WizardStepProps<ContactFormStep>, 'bannerTitle' | 'discard'>
>;

const getAccessToken = async (
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
) => {
  const tokenResult = await instance.acquireTokenSilent(
    silentRequestFor(accounts[0]),
  );

  return tokenResult.accessToken;
};

export const loadContactDetails =
  (accounts: AccountInfo[], instance: IPublicClientApplication) =>
  async (abortSignal?: AbortSignal) => {
    if (accounts.length === 0) {
      throw new Error('There was an error retrieving your contact details.');
    }

    const client = new ContactClient();
    client.setAuthToken(await getAccessToken(accounts, instance));

    return {
      stepValues: {
        ...(await client.getUserContact(undefined, abortSignal)),
      },
    };
  };

const getContactErrorRedirect = (errorCode: number, errorType: ErrorType) =>
  errorType === ErrorType.Load
    ? redirectHomeOnPreconditionFailed(errorCode, errorType)
    : undefined;

const handleContactSaveError = (error: unknown) => {
  const problemDetails = error as ValidationProblemDetails | null;

  if (problemDetails?.status === HttpStatusCode.PreconditionFailed) {
    setDashboardNotification({
      message:
        'This contact already exists. Please review the details and try again.',
      severity: NotificationSeverity.Error,
    });
    return;
  }

  setDashboardNotification({
    message: 'There was an error saving your contact details.',
    severity: NotificationSeverity.Error,
  });
};

export const completeContactDetails =
  (
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    accountContext: AccountContextState | null,
  ) =>
  async (
    values: ContactFormStep,
    _isDirty: boolean,
    abortSignal?: AbortSignal,
  ) => {
    if (accounts.length === 0) {
      throw new Error('There was an error saving your contact details.');
    }

    try {
      const client = new ContactClient();
      client.setAuthToken(await getAccessToken(accounts, instance));
      await client.saveContactDetails(
        {
          formStep: {
            ...values,
          },
        },
        abortSignal,
      );
      accountContext?.setContactCompleted();
      setDashboardNotification({
        message: 'Your contact details have been successfully saved.',
        severity: NotificationSeverity.Success,
      });
    } catch (error) {
      handleContactSaveError(error);
      throw error;
    }
  };

export const createContactWizardStepProps =
  ({ bannerTitle, discard }: ContactWizardStepOptions) =>
  (
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    statuses: FormStepStatusDto[],
    accountContext: AccountContextState | null,
    _contactId: number,
  ): WizardStepProps<ContactFormStep> => ({
    initialValues: {},
    stepStatuses: statuses,
    loadStepValues: loadContactDetails(accounts, instance),
    location: '/',
    title: 'My contact details',
    hidingFields: {
      contact: {
        titleOther: (values: ContactFormStep) =>
          values.contact?.title !== Title.Other,
      },
    },
    validateHard: contactSubmitValidation,
    onSaveAndNext: completeContactDetails(accounts, instance, accountContext),
    bannerTitle,
    discard,
    getRedirectionLocationOnError: getContactErrorRedirect,
  });

export type ContactWizardStepPropsFactory = ReturnType<
  typeof createContactWizardStepProps
>;
