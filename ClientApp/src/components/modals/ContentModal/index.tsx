import type { ReactElement } from 'react';
import PrimaryButton from '../../Buttons/PrimaryButton';
import AriaModal from '../AriaModal';

export interface ContentModalProps {
  /** Controls whether the modal is visible. */
  showModal: boolean;
  /** Called when the modal close control or primary action is activated. */
  onCancelModal: () => void;
  /** Main content rendered in the modal body. */
  modalBody: ReactElement;
  /** Heading that names the modal dialog. */
  modalTitle: string;
}

/** Displays supplied content in a modal with a primary action. */
const ContentModal = (props: Readonly<ContentModalProps>) => {
  const { showModal, onCancelModal, modalBody, modalTitle } = props;

  return (
    <AriaModal
      isOpen={showModal}
      onClose={onCancelModal}
      title={modalTitle}
      size='lg'
      testId='content-modal'
      closeButton
      isDismissable
      isKeyboardDismissDisabled={false}
      footerClassName='justify-content-end'
      footer={
        <PrimaryButton data-testid='close-button' onClick={onCancelModal}>
          Close
        </PrimaryButton>
      }
    >
      {modalBody}
    </AriaModal>
  );
};

export default ContentModal;
