import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { RequestForQuoteClient } from '../../api/web-api-client';
import type { FormValues } from '../../components/forms/types';
import type {
  WizardFormStepValues,
  WizardStepProps,
} from '../../components/forms/WizardForm/types';
import { silentRequestFor } from '../../authentication/silentRequest';

type RequestForQuoteStepLoader<TValues extends FormValues> = (
  client: RequestForQuoteClient,
  id: string,
  abortSignal?: AbortSignal,
) => Promise<TValues>;

type RequestForQuoteStepSaver<TValues extends FormValues> = (
  client: RequestForQuoteClient,
  id: string,
  values: TValues,
  isComplete: boolean,
  abortSignal?: AbortSignal,
) => Promise<unknown>;

const withRequestForQuoteClient = async <T>(
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  noAccountsMessage: string,
  action: (client: RequestForQuoteClient) => Promise<T>,
  handleError?: (error: unknown) => T | Promise<T>,
): Promise<T> => {
  if (accounts.length === 0) {
    throw new Error(noAccountsMessage);
  }

  try {
    const client = new RequestForQuoteClient();
    const tokenResult = await instance.acquireTokenSilent(
      silentRequestFor(accounts[0]),
    );
    client.setAuthToken(tokenResult.accessToken);

    return await action(client);
  } catch (error) {
    if (handleError) {
      return handleError(error);
    }

    throw error;
  }
};

export const loadRequestForQuoteStep =
  <TValues extends FormValues>(
    id: string,
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    load: RequestForQuoteStepLoader<TValues>,
    handleError?: (error: unknown) => TValues | Promise<TValues>,
  ): WizardStepProps<TValues>['loadStepValues'] =>
  async (abortSignal?: AbortSignal): Promise<WizardFormStepValues<TValues>> => {
    const values = await withRequestForQuoteClient(
      accounts,
      instance,
      'There was an error retrieving your details.',
      (client) => load(client, id, abortSignal),
      handleError,
    );

    return { stepValues: { ...values } };
  };

export const saveRequestForQuoteStep =
  <TValues extends FormValues>(
    id: string,
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    isComplete: boolean,
    save: RequestForQuoteStepSaver<TValues>,
    handleError?: (error: unknown) => unknown,
  ): NonNullable<WizardStepProps<TValues>['onSaveAndNext']> =>
  async (values: TValues, _isDirty: boolean, abortSignal?: AbortSignal) =>
    withRequestForQuoteClient(
      accounts,
      instance,
      'error',
      (client) => save(client, id, values, isComplete, abortSignal),
      handleError,
    );
