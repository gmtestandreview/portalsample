import { useMsal } from '@azure/msal-react';
import { useParams } from 'react-router';
import RhfSingleStepWizard from '../../components/forms/WizardForm/RhfSingleStepWizard';
import type { RhfWizardRoutedStepProps } from '../../components/forms/WizardForm/RhfWizardRoutedStep';
import type { FormValues } from '../../components/forms/types';
import { mergeCompleteAccountContext } from '../../authentication/accountContextHelpers';
import useHtmlTitle from '../../components/Utilities/useHtmlTitle';
import useBodyClass from '../../components/Utilities/useBodyClass';
import { FormStepStatus } from '../../api/web-api-client';
import type { FormStepStatusDto } from '../../api/web-api-client';
import {
  useAccountDispatch,
  useAccountState,
} from '../../authentication/hooks';
import type { ContactWizardStepPropsFactory } from './contactWizardStepProps';
import ContactDetails from './contactDetails';

interface ContactWizardProps {
  pageTitle: string;
  wizard: Pick<
    RhfWizardRoutedStepProps<FormValues>,
    | 'locationOnCompletion'
    | 'lastStepNextButtonTitle'
    | 'canSaveDraft'
    | 'confirmationOnSubmission'
  >;
  getStepProps: ContactWizardStepPropsFactory;
}

const statuses: FormStepStatusDto[] = [{ status: FormStepStatus.NotStarted }];

const ContactWizard = ({
  pageTitle,
  wizard,
  getStepProps,
}: ContactWizardProps) => {
  const { accounts, instance } = useMsal();
  const { id } = useParams();
  const account = mergeCompleteAccountContext(
    useAccountState(),
    useAccountDispatch(),
  );

  useHtmlTitle(pageTitle);
  useBodyClass('wizard');

  return (
    <RhfSingleStepWizard
      wizard={wizard}
      step={getStepProps(
        accounts,
        instance,
        statuses,
        account,
        Number(id ?? 0),
      )}
    >
      <ContactDetails />
    </RhfSingleStepWizard>
  );
};

export default ContactWizard;
