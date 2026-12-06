import { useBlocker } from 'react-router';
import type { RouteLeavingGuardProps } from './types';
import PrimaryButton from '../Buttons/PrimaryButton';
import SecondaryButton from '../Buttons/SecondaryButton';
import AriaModal from '../modals/AriaModal';

/** Prompts users to confirm before leaving a route with unsaved changes. */
const RouteLeavingGuard = ({
  when,
  title = 'Unsaved changes',
  body = 'You have made changes to this form. You can discard your changes, or cancel to stay on the page.',
  cancelBtn = 'Cancel',
  confirmBtn = 'Discard changes',
  onProceed,
}: Readonly<RouteLeavingGuardProps>) => {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      Boolean(when) && currentLocation.pathname !== nextLocation.pathname,
  );

  const closeModal = () => {
    if (blocker.state === 'blocked') {
      blocker.reset();
    }
  };

  const handleConfirmNavigationClick = () => {
    if (blocker.state === 'blocked') {
      onProceed?.();
      blocker.proceed();
    }
  };

  return (
    <AriaModal
      isOpen={blocker.state === 'blocked'}
      onClose={closeModal}
      title={title}
      testId='prompt-save-modal'
      footer={
        <div className='mt-5 d-grid w-100 gap-3 d-md-flex justify-content-md-between'>
          <SecondaryButton
            type='button'
            data-testid='prompt-cancel-button'
            onClick={closeModal}
            className='btn-tertiary me-md-auto order-2 order-md-0'
          >
            <i className='icon-close me-1' aria-hidden='true' />
            {cancelBtn}
          </SecondaryButton>
          <PrimaryButton
            type='button'
            data-testid='prompt-leave-button'
            onClick={handleConfirmNavigationClick}
            className='ms-md-auto'
          >
            {confirmBtn}
          </PrimaryButton>
        </div>
      }
    >
      {body}
    </AriaModal>
  );
};
export default RouteLeavingGuard;
