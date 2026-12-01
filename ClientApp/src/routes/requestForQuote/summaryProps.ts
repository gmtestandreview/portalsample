import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { Title } from '../../api/web-api-client';
import type {
  FormStepStatusDto,
  RequestForQuoteSummary,
} from '../../api/web-api-client';
import type {
  ErrorType,
  WizardStepProps,
} from '../../components/forms/WizardForm/types';
import type { AccountDetails } from '../../authentication/accountContext';
import AppLogger from '../../instrumentation/AppLogger';
import {
  loadRequestForQuoteStep,
  saveRequestForQuoteStep,
} from './stepPropsHelpers';
import { wizardStepBannerProps } from '../common/wizardStepBannerProps';

const getRedirectionLocationOnError =
  (_id: string) => (_errorCode: number, _errorType: ErrorType) =>
    '/not-found';

const createSummaryProps = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  accountDetails: AccountDetails,
  statuses: FormStepStatusDto[],
  bannerTitle: string,
  isSubmitted: boolean,
): WizardStepProps<RequestForQuoteSummary> => ({
  initialValues: {},
  stepStatuses: statuses,
  loadStepValues: loadRequestForQuoteStep<RequestForQuoteSummary>(
    id,
    accounts,
    instance,
    (client, summaryId, abortSignal) =>
      isSubmitted
        ? client.getSubmittedSummary(summaryId, abortSignal)
        : client.getSummary(summaryId, abortSignal),
    isSubmitted
      ? undefined
      : (error) => {
          AppLogger.error('Failed to load summary', error as Error, { Id: id });
          throw new Error('There was an error retrieving your details.');
        },
  ),
  location: isSubmitted ? '' : '/summary',
  title: isSubmitted ? 'Summary' : 'Summary and submit',
  hidingFields: {
    organisationAndContact: {
      branchOrLocationName: (x: RequestForQuoteSummary) =>
        !x.organisationAndContact?.branchOrLocationName,
      ...(isSubmitted
        ? {}
        : { principalContactHide: (_x: RequestForQuoteSummary) => false }),
      contact: {
        titleOther: (x: RequestForQuoteSummary) =>
          x.organisationAndContact?.contact?.title !== Title.Other,
      },
    },
  },
  onSaveAndNext: saveRequestForQuoteStep<RequestForQuoteSummary>(
    id,
    accounts,
    instance,
    true,
    (client, summaryId, values, _isComplete, abortSignal) =>
      client.submit(
        summaryId,
        {
          applicationId: summaryId,
          formStep: values,
          isCompletingStep: true,
        },
        abortSignal,
      ),
    isSubmitted
      ? undefined
      : (error) => {
          AppLogger.error('failoed to submit form', error as Error, { Id: id });
        },
  ),
  ...wizardStepBannerProps(id, accountDetails, bannerTitle),
  getRedirectionLocationOnError: getRedirectionLocationOnError(id),
  isSummaryPage: true,
});

export const requestForQuoteSummaryProps = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  accountDetails: AccountDetails,
  statuses: FormStepStatusDto[],
  bannerTitle: string,
) =>
  createSummaryProps(
    id,
    accounts,
    instance,
    accountDetails,
    statuses,
    bannerTitle,
    false,
  );

export const viewRequestForQuoteSummaryProps = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  accountDetails: AccountDetails,
  statuses: FormStepStatusDto[],
  bannerTitle: string,
) =>
  createSummaryProps(
    id,
    accounts,
    instance,
    accountDetails,
    statuses,
    bannerTitle,
    true,
  );
