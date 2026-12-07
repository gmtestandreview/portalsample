import type { RhfWizardRoutedStepProps } from '../../../components/forms/WizardForm/RhfWizardRoutedStep';
import type { FormValues } from '../../../components/forms/types';
import ContactWizard from '../ContactWizard';
import updateContactProps from './updateContactProps';

const updateContactWizardProps = {
  locationOnCompletion: '/',
  lastStepNextButtonTitle: 'Save and close',
  canSaveDraft: false,
  confirmationOnSubmission: {
    modalTitle: 'Update contact confirmation',
    modalBodyText: 'Are you sure you want to update this contact?',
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

/** Provides the workflow for editing an existing contact. */
const UpdateContact = () => (
  <ContactWizard
    pageTitle='Update contact | NMI Services portal'
    wizard={updateContactWizardProps}
    getStepProps={updateContactProps}
  />
);

export default UpdateContact;
