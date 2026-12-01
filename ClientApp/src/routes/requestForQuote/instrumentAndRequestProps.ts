import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { YesNo } from '../../api/web-api-client';
import type {
  InstrumentAndRequestStep,
  FormStepStatusDto,
} from '../../api/web-api-client';
import type { WizardStepProps } from '../../components/forms/WizardForm/types';
import { discardChanges } from '../common/constants';
import {
  instrumentAndRequestSaveValidation,
  instrumentAndRequestSubmitValidation,
} from './validation';
import type { AccountDetails } from '../../authentication/accountContext';
import { dateOnlyToApiDate, parseApiDateOnlyInput } from '../../utils/dateOnly';
import {
  loadRequestForQuoteStep,
  saveRequestForQuoteStep,
} from './stepPropsHelpers';
import { wizardStepBannerProps } from '../common/wizardStepBannerProps';

const saveStep = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  isComplete: boolean,
) =>
  saveRequestForQuoteStep<InstrumentAndRequestStep>(
    id,
    accounts,
    instance,
    isComplete,
    async (client, quoteId, values, completesStep, abortSignal) => {
      let formStepValues: InstrumentAndRequestStep | undefined;
      if (values.preferredInstrumentOrArtefactAvailabilityDate) {
        const preferredAvailabilityDate = parseApiDateOnlyInput(
          values.preferredInstrumentOrArtefactAvailabilityDate,
        );
        const updatedValues = {
          ...values,
          preferredInstrumentOrArtefactAvailabilityDate:
            preferredAvailabilityDate
              ? dateOnlyToApiDate(preferredAvailabilityDate)
              : values.preferredInstrumentOrArtefactAvailabilityDate,
        };
        formStepValues = updatedValues;
      } else {
        formStepValues = values;
      }

      await client.saveInstrumentAndRequest(
        quoteId,
        {
          applicationId: quoteId,
          formStep: formStepValues,
          isCompletingStep: completesStep,
        },
        abortSignal,
      );
    },
  );

/** The serial number only applies when the request says one is available. */
export const isSerialNumberHidden = (x: InstrumentAndRequestStep) =>
  x.hasSerialNumber !== YesNo.Yes;

const instrumentAndRequestProps = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  accountDetails: AccountDetails,
  statuses: FormStepStatusDto[],
  bannerTitle: string,
): WizardStepProps<InstrumentAndRequestStep> => ({
  initialValues: {},
  stepStatuses: statuses,
  loadStepValues: loadRequestForQuoteStep<InstrumentAndRequestStep>(
    id,
    accounts,
    instance,
    (client, quoteId, abortSignal) =>
      client.getInstrumentAndRequest(quoteId, abortSignal),
  ),
  location: '/instrument-and-request',
  title: 'Instrument and request',
  hidingFields: {
    serialNumber: isSerialNumberHidden,
  },
  validateHard: instrumentAndRequestSubmitValidation,
  validateSoft: instrumentAndRequestSaveValidation,
  onSaveAndExit: saveStep(id, accounts, instance, false),
  onSaveAndNext: saveStep(id, accounts, instance, true),
  ...wizardStepBannerProps(id, accountDetails, bannerTitle),
  // getRedirectionLocationOnError: getRedirectionLocationOnError(id),
  discard: discardChanges,
});

export default instrumentAndRequestProps;
