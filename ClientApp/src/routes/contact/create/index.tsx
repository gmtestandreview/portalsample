import type { RhfWizardRoutedStepProps } from '../../../components/forms/WizardForm/RhfWizardRoutedStep';
import type { FormValues } from '../../../components/forms/types';
import ContactWizard from '../ContactWizard';
import createContactProps from './createContactProps';

const createContactWizardProps = {
  locationOnCompletion: '/success-creating-account',
  lastStepNextButtonTitle: 'Create account',
  canSaveDraft: false,
  confirmationOnSubmission: {
    modalTitle: 'Create contact confirmation',
    modalBodyText: 'Are you sure you want to create this contact?',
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

/** Provides the workflow for creating a contact for an organisation. */
const CreateContact = () => (
  <ContactWizard
    pageTitle='Update contact | NMI Services portal'
    wizard={createContactWizardProps}
    getStepProps={createContactProps}
  />
);

export default CreateContact;
