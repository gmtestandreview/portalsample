import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import type { AccountDetails } from '../../authentication/accountContext';
import type { FormValues } from '../../components/forms/types';
import type {
  ErrorType,
  WizardStepProps,
} from '../../components/forms/WizardForm/types';
import { discardChanges } from './constants';
import { wizardStepBannerProps } from './wizardStepBannerProps';

type SaveStepFactory<TValues extends FormValues> = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  isComplete: boolean,
) => NonNullable<WizardStepProps<TValues>['onSaveAndNext']>;

interface OrganisationAndContactCommonPropsArgs<TValues extends FormValues> {
  id: string;
  accounts: AccountInfo[];
  instance: IPublicClientApplication;
  accountDetails: AccountDetails;
  bannerTitle: string;
  validateSoft: WizardStepProps<TValues>['validateSoft'];
  saveStep: SaveStepFactory<TValues>;
}

export const createOrganisationAndContactCommonProps = <
  TValues extends FormValues,
>({
  id,
  accounts,
  instance,
  accountDetails,
  bannerTitle,
  validateSoft,
  saveStep,
}: OrganisationAndContactCommonPropsArgs<TValues>): Pick<
  WizardStepProps<TValues>,
  | 'validateSoft'
  | 'onSaveAndExit'
  | 'onSaveAndNext'
  | 'bannerTitle'
  | 'bannerRefTitle'
  | 'bannerSubTitle'
  | 'getRedirectionLocationOnError'
  | 'discard'
> => ({
  validateSoft,
  onSaveAndExit: saveStep(id, accounts, instance, false),
  onSaveAndNext: saveStep(id, accounts, instance, true),
  ...wizardStepBannerProps(id, accountDetails, bannerTitle),
  getRedirectionLocationOnError: (_errorCode: number, _errorType: ErrorType) =>
    '/not-found',
  discard: discardChanges,
});
