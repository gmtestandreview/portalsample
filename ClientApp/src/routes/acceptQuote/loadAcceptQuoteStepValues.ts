import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { AcceptQuoteClient } from '../../api/web-api-client';
import { createAuthenticatedClient } from '../../authentication/authenticatedClient';
import type { WizardFormStepValues } from '../../components/forms/WizardForm/types';

type LoadStepValues<TStep extends object> = (
  client: AcceptQuoteClient,
  id: string,
  abortSignal?: AbortSignal,
) => Promise<TStep>;

const loadAcceptQuoteStepValues =
  <TStep extends object>(
    id: string,
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    loadStepValues: LoadStepValues<TStep>,
  ) =>
  async (abortSignal?: AbortSignal): Promise<WizardFormStepValues<TStep>> => {
    if (accounts.length === 0) {
      throw new Error('There was an error retrieving your details.');
    }

    const client = await createAuthenticatedClient(
      AcceptQuoteClient,
      accounts,
      instance,
    );
    const stepValues = await loadStepValues(client, id, abortSignal);

    return { stepValues: { ...stepValues } };
  };

export default loadAcceptQuoteStepValues;
