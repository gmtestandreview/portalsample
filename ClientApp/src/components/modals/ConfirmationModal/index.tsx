import type React from 'react';
import PrimaryButton from '../../Buttons/PrimaryButton';
import SecondaryButton from '../../Buttons/SecondaryButton';
import AriaModal from '../AriaModal';

export interface ConfirmationModalProps {
  isOpen: boolean;
  closeModal: () => void;
  onModalYes: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onModalNo: () => void;
  titleText: string;
  bodyText: string | React.JSX.Element;
  noButtonTitle: string;
  yesButtonTitle: string;
}

const ConfirmationModal = (props: Readonly<ConfirmationModalProps>) => {
  const {
    isOpen,
    closeModal,
    onModalYes,
    onModalNo,
    titleText,
    bodyText,
    noButtonTitle,
    yesButtonTitle,
  } = props;

  const onModalYesClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    closeModal();
    onModalYes(e);
  };

  const onModalNoClick = () => {
    closeModal();
    onModalNo();
  };

  return (
    <AriaModal
      isOpen={isOpen}
      onClose={onModalNo}
      title={titleText}
      size='lg'
      testId='prompt-confirmation-modal'
      footer={
        <div className='mt-5 d-grid w-100 gap-3 d-md-flex justify-content-md-between'>
          <SecondaryButton
            type='button'
            data-testid='prompt-no-button'
            onClick={onModalNoClick}
            className='btn-tertiary me-md-auto order-2 order-md-0'
          >
            <i className='icon-close me-1' aria-hidden='true' />
            {noButtonTitle}
          </SecondaryButton>
          <PrimaryButton
            type='button'
            data-testid='prompt-yes-button'
            onClick={onModalYesClick}
            className='ms-md-auto'
          >
            {yesButtonTitle}
          </PrimaryButton>
        </div>
      }
    >
      <div>{bodyText}</div>
    </AriaModal>
  );
};

export default ConfirmationModal;
