import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import {
  type FormStepStatusDto,
  type PatternApprovalOrgAndContact,
  RequestForPatternApprovalClient,
  Title,
  YesNo,
} from '../../api/web-api-client';
import { createAuthenticatedClient } from '../../authentication/authenticatedClient';
import type { WizardStepProps } from '../../components/forms/WizardForm/types';
import { createOrganisationAndContactCommonProps } from '../common/organisationAndContactCommonProps';
import {
  patternApprovalOrgAndContactSaveValidation,
  patternApprovalOrgAndContactSubmitValidation,
} from './validation';
import type { AccountDetails } from '../../authentication/accountContext';
import AppLogger from '../../instrumentation/AppLogger';
import { loadTaWizardStep } from './stepPropsHelpers';

const loadOrganisationAndContact = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
) =>
  loadTaWizardStep(
    id,
    accounts,
    instance,
    (client, organisationId, abortSignal) =>
      client.getOrganisationAndContact(organisationId, abortSignal),
    {
      failure: 'Failed to load PA org and contact details',
      missingAccounts:
        'There are no accounts available to load PA organisation and contact details',
    },
  );

const saveStep =
  (
    id: string,
    accounts: AccountInfo[],
    instance: IPublicClientApplication,
    isComplete: boolean,
  ) =>
  async (
    values: PatternApprovalOrgAndContact,
    _isDirty: boolean,
    abortSignal?: AbortSignal,
  ) => {
    if (accounts.length > 0) {
      try {
        const client = await createAuthenticatedClient(
          RequestForPatternApprovalClient,
          accounts,
          instance,
        );
        await client.saveOrganisationAndContact(
          id,
          {
            applicationId: id,
            formStep: values,
            isCompletingStep: isComplete,
          },
          abortSignal,
        );
      } catch (error) {
        AppLogger.error(
          'Failed to save PA org and contact details',
          error as Error,
          { Id: id },
        );
        throw new Error(
          `Failed to save PA org and contact details. Id: ${id}`,
          { cause: error },
        );
      }
    } else {
      AppLogger.verbose(
        'There are no accounts available to save PA organisation and contact details',
        { Id: id, Accounts: accounts },
      );
      throw new Error(
        `There are no accounts available to save PA organisation and contact details. Id: ${id}`,
      );
    }
  };

const OrganisationAndContactProps = (
  id: string,
  accounts: AccountInfo[],
  instance: IPublicClientApplication,
  accountDetails: AccountDetails,
  statuses: FormStepStatusDto[],
  bannerTitle: string,
): WizardStepProps<PatternApprovalOrgAndContact> => ({
  initialValues: {},
  stepStatuses: statuses,
  loadStepValues: loadOrganisationAndContact(id, accounts, instance),
  location: '/organisation-details',
  title: 'Organisation details',
  hidingFields: {
    isManufacturerHide: (x: Partial<PatternApprovalOrgAndContact>) =>
      x.isManufacturer === YesNo.Yes || x.isManufacturer === undefined,
    isCurrentOrganisationHide: (_x: Partial<PatternApprovalOrgAndContact>) =>
      true,
    principalContactHide: (x: Partial<PatternApprovalOrgAndContact>) =>
      x.isPrincipalContact === YesNo.Yes || x.isPrincipalContact === undefined,
    principalInvoiceContactHide: (x: Partial<PatternApprovalOrgAndContact>) =>
      x.isPrincipalInvoiceContact === YesNo.Yes ||
      x.isPrincipalInvoiceContact === undefined,
    contact: {
      titleOther: (x: Partial<PatternApprovalOrgAndContact>) =>
        x.contact?.title !== Title.Other,
    },
    invoiceContact: {
      titleOther: (x: Partial<PatternApprovalOrgAndContact>) =>
        x.invoiceContact?.title !== Title.Other,
    },
  },
  validateHard: patternApprovalOrgAndContactSubmitValidation,
  ...createOrganisationAndContactCommonProps({
    id,
    accounts,
    instance,
    accountDetails,
    bannerTitle,
    validateSoft: patternApprovalOrgAndContactSaveValidation,
    saveStep,
  }),
});

export default OrganisationAndContactProps;
