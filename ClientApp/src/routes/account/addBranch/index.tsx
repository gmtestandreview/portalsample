import { useMsal } from '@azure/msal-react';
import RhfSingleStepWizard from '../../../components/forms/WizardForm/RhfSingleStepWizard';
import type { RhfWizardRoutedStepProps } from '../../../components/forms/WizardForm/RhfWizardRoutedStep';
import type { FormValues } from '../../../components/forms/types';
import addBranchProps from './addBranchProps';
import useHtmlTitle from '../../../components/Utilities/useHtmlTitle';
import useBodyClass from '../../../components/Utilities/useBodyClass';
import { FormStepStatus } from '../../../api/web-api-client';
import type { FormStepStatusDto } from '../../../api/web-api-client';
import { mergeCompleteAccountContext } from '../../../authentication/accountContextHelpers';
import {
  useAccountDispatch,
  useAccountState,
} from '../../../authentication/hooks';
import { useModalDispatch } from '../../../components/modals/ModalContext';
import OrganisationDetails from '../organisationDetails';

const addBranchWizardProps = {
  locationOnCompletion: '/',
  lastStepNextButtonTitle: 'Save and close',
  // nextButtonTitle: 'Save and next',
  canSaveDraft: false,
  confirmationOnSubmission: {
    modalTitle: 'Add branch or location confirmation',
    modalBodyText: 'Are you sure you want to add this branch/location?',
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

/** Provides the wizard for adding a branch or location to an organisation. */
const AddBranch = () => {
  const { accounts, instance } = useMsal();
  const modalDispatch = useModalDispatch();
  const account = mergeCompleteAccountContext(
    useAccountState(),
    useAccountDispatch(),
  );
  const onShowBranchSelector = () => modalDispatch?.setShowBranchSelector(true);
  useHtmlTitle('Add branch or location | NMI Services portal');
  useBodyClass('wizard');
  return (
    <RhfSingleStepWizard
      wizard={addBranchWizardProps}
      step={addBranchProps(
        accounts,
        instance,
        statuses,
        account,
        onShowBranchSelector,
      )}
    >
      <OrganisationDetails />
    </RhfSingleStepWizard>
  );
};

export default AddBranch;
