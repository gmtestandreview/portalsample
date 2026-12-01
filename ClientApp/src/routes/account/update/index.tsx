import { useMsal } from '@azure/msal-react';
import { Navigate, useParams } from 'react-router';
import RhfSingleStepWizard from '../../../components/forms/WizardForm/RhfSingleStepWizard';
import type { RhfWizardRoutedStepProps } from '../../../components/forms/WizardForm/RhfWizardRoutedStep';
import type { FormValues } from '../../../components/forms/types';
import updateAccountProps from './updateAccountProps';
import { mergeCompleteAccountContext } from '../../../authentication/accountContextHelpers';
import useHtmlTitle from '../../../components/Utilities/useHtmlTitle';
import useBodyClass from '../../../components/Utilities/useBodyClass';
import { FormStepStatus } from '../../../api/web-api-client';
import type { FormStepStatusDto } from '../../../api/web-api-client';
import {
  useAccountDispatch,
  useAccountState,
} from '../../../authentication/hooks';
import OrganisationDetails from '../organisationDetails';
import { getValidPositiveIntegerId } from '../../common/routeParams';

const updateAccountWizardProps = {
  locationOnCompletion: '/',
  lastStepNextButtonTitle: 'Save and close',
  // nextButtonTitle: 'Save and next',
  canSaveDraft: false,
  confirmationOnSubmission: {
    modalTitle: 'Update organisation confirmation',
    modalBodyText: 'Are you sure you want to update this organisation?',
    yesButtonTitle: 'Yes, submit',
    noButtonTitle: 'No, cancel',
  },
} satisfies Pick<
  RhfWizardRoutedStepProps<FormValues>,
  | 'locationOnCompletion'
  | 'lastStepNextButtonTitle'
  | 'canSaveDraft'
  | 'confirmationOnSubmission'
>;

const statuses: FormStepStatusDto[] = [{ status: FormStepStatus.NotStarted }];

/** Provides the workflow for editing an existing organisation account. */
const UpdateAccount = () => {
  const { accounts, instance } = useMsal();
  const { id } = useParams();
  const account = mergeCompleteAccountContext(
    useAccountState(),
    useAccountDispatch(),
  );

  const accountId = getValidPositiveIntegerId(id);
  useHtmlTitle('Manage organisation | NMI Services portal');
  useBodyClass('wizard');

  if (accountId === null) {
    return <Navigate to='/not-found' replace />;
  }

  return (
    <RhfSingleStepWizard
      wizard={updateAccountWizardProps}
      step={updateAccountProps(
        accounts,
        instance,
        statuses,
        account,
        accountId,
      )}
    >
      <OrganisationDetails />
    </RhfSingleStepWizard>
  );
};

export default UpdateAccount;
