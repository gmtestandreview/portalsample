import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import { Title, YesNo } from '../../api/web-api-client';
import type {
  FormStepStatusDto,
  OrganisationAndContact,
} from '../../api/web-api-client';
import type { WizardStepProps } from '../../components/forms/WizardForm/types';
import { createOrganisationAndContactCommonProps } from '../common/organisationAndContactCommonProps';
import {
  organisationAndContactSaveValidation,
  organisationAndContactSubmitValidation,
} from './validation';
import type { AccountDetails } from '../../authentication/accountContext';
import {
  loadRequestForQuoteStep,
  saveRequestForQuoteStep,
} from './stepPropsHelpers';

const saveStep = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  isComplete: boolean,
) =>
  saveRequestForQuoteStep(
    id,
    accounts,
    instance,
    isComplete,
    (client, quoteId, values, completesStep, abortSignal) =>
      client.saveOrganisationAndContact(
        quoteId,
        {
          applicationId: quoteId,
          formStep: values,
          isCompletingStep: completesStep,
        },
        abortSignal,
      ),
  );

const organisationAndContactProps = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  accountDetails: AccountDetails,
  statuses: FormStepStatusDto[],
  bannerTitle: string,
): WizardStepProps<OrganisationAndContact> => ({
  initialValues: {},
  stepStatuses: statuses,
  loadStepValues: loadRequestForQuoteStep(
    id,
    accounts,
    instance,
    (client, quoteId, abortSignal) =>
      client.getOrganisationAndContact(quoteId, abortSignal),
  ),
  location: '/organisation-and-contact',
  title: 'Organisation and contact',
  hidingFields: {
    businessOrTradingName: (_x: OrganisationAndContact) => false,
    branchOrLocationName: (_x: OrganisationAndContact) => false,
    principalContactHide: (x: OrganisationAndContact) =>
      x.isPrincipalContact === YesNo.Yes,
    contact: {
      titleOther: (x: OrganisationAndContact) =>
        x.contact?.title !== Title.Other,
    },
  },
  validateHard: organisationAndContactSubmitValidation,
  ...createOrganisationAndContactCommonProps({
    id,
    accounts,
    instance,
    accountDetails,
    bannerTitle,
    validateSoft: organisationAndContactSaveValidation,
    saveStep,
  }),
});

export default organisationAndContactProps;
