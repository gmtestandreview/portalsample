import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { RequestForPatternApprovalClient } from '../../api/web-api-client';
import type {
  WizardFormStepValues,
  WizardStepProps,
} from '../../components/forms/WizardForm/types';
import type { FormValues } from '../../components/forms/types';
import { createAuthenticatedClient } from '../../authentication/authenticatedClient';
import AppLogger from '../../instrumentation/AppLogger';

interface TaStepLoadMessages {
  failure: string;
  missingAccounts: string;
}

type TaStepLoader<TValues extends FormValues> = (
  client: RequestForPatternApprovalClient,
  id: string,
  abortSignal?: AbortSignal,
) => Promise<TValues>;

export const loadTaWizardStep =
  <TValues extends FormValues>(
    id: string,
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    load: TaStepLoader<TValues>,
    messages: TaStepLoadMessages,
  ): WizardStepProps<TValues>['loadStepValues'] =>
  async (abortSignal?: AbortSignal): Promise<WizardFormStepValues<TValues>> => {
    if (accounts.length === 0) {
      AppLogger.verbose(messages.missingAccounts, {
        Id: id,
        Accounts: accounts,
      });
      throw new Error(`${messages.missingAccounts}. Id: ${id}`);
    }

    try {
      const client = await createAuthenticatedClient(
        RequestForPatternApprovalClient,
        accounts,
        instance,
      );
      const values = await load(client, id, abortSignal);

      return { stepValues: { ...values } };
    } catch (error) {
      AppLogger.error(messages.failure, error as Error, { Id: id });
      throw new Error(`${messages.failure}. Id: ${id}`, { cause: error });
    }
  };
