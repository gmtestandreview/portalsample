import { useMsal } from '@azure/msal-react';
import type React from 'react';
import { useNavigate } from 'react-router';
import { useModalState, useModalDispatch } from '../ModalContext';
import PrimaryButton from '../../Buttons/PrimaryButton';
import SecondaryButton from '../../Buttons/SecondaryButton';
import ButtonGroup, { type ButtonGroupProps } from '../../Buttons/ButtonGroup';
import {
  ApplicationClient,
  ApplicationType,
} from '../../../api/web-api-client';
import { silentRequestFor } from '../../../authentication/silentRequest';
import { setDashboardNotification } from '../../../storage/notification';
import { NotificationSeverity } from '../../../storage/types';
import AppLogger from '../../../instrumentation/AppLogger';
import { trackGAEvent } from '../../../analytics/GoogleAnalytics';
import AriaModal from '../AriaModal';

interface SaveButtonProps {
  onClick: () => void;
}

const SaveButton = (props: Readonly<SaveButtonProps>): React.JSX.Element => {
  const { onClick } = props;
  return (
    <PrimaryButton
      data-testid='save-button'
      onClick={onClick}
      className='ms-md-auto'
    >
      Yes, delete
    </PrimaryButton>
  );
};

type RFQDeleteButtonsProps = ButtonGroupProps;

const RFQDeleteButtons = (props: Readonly<RFQDeleteButtonsProps>) => {
  const { left, right } = props;
  return <ButtonGroup left={left} right={right} />;
};

const RFQDeleteModal = () => {
  const modalState = useModalState();
  const modalDispatch = useModalDispatch();
  const { accounts, instance } = useMsal();
  const navigate = useNavigate();

  const handleClose = () => {
    modalDispatch?.setShowRFQDeleteModal(false, '');
  };

  const onContinueRFQDeleteModal = async () => {
    try {
      const client = new ApplicationClient();
      const tokenResult = await instance.acquireTokenSilent(
        silentRequestFor(accounts[0]),
      );
      client.setAuthToken(tokenResult.accessToken);
      const { rfqId } = modalState ?? {};
      if (rfqId !== undefined) {
        await client.deleteApplication(rfqId, {
          applicationType: ApplicationType.QuoteRequest,
        });
        setDashboardNotification({
          message: 'The draft request has been successfully deleted',
          severity: NotificationSeverity.Success,
        });
      }
      handleClose();
    } catch (e) {
      AppLogger.error(
        `Failed to delete application: ${modalState?.rfqId ?? ''}`,
        e as Error,
      );
    } finally {
      modalDispatch?.setShowRFQDeleteModal(false, '');
      void navigate('/');
    }
  };

  const saveButton = () => (
    <SaveButton
      onClick={() => {
        void onContinueRFQDeleteModal();
        trackGAEvent('Save RFQ Delete Modal');
      }}
    />
  );

  const closeButton = () => (
    <SecondaryButton
      type='button'
      data-testid='exit-portal-button'
      onClick={() => {
        handleClose();
        trackGAEvent('Close RFQ Delete Modal');
      }}
      className='btn-tertiary me-md-auto order-2 order-md-0'
    >
      <i className='icon-close me-1' aria-hidden='true' />
      {' Cancel'}
    </SecondaryButton>
  );

  return (
    <AriaModal
      isOpen={modalState?.showRFQDeleteModal ?? false}
      onClose={handleClose}
      title='Confirm deletion'
      size='lg'
      testId='prompt-rfqdelete-modal'
      closeButton
      footer={
        <div className='d-inline'>
          <RFQDeleteButtons
            left={() => closeButton()}
            right={() => saveButton()}
          />
        </div>
      }
    >
      <div aria-live='assertive'>
        <p>
          {'Are you sure you want to delete this Request Ref ID '}
          <strong>{modalState?.rfqId}</strong>
          {'? Deleting this request cannot be undone.'}
        </p>
      </div>
    </AriaModal>
  );
};

export default RFQDeleteModal;
