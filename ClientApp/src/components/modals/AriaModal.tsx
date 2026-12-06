import { useId } from 'react';
import type { ReactNode } from 'react';
import {
  Dialog,
  Modal as AriaModalSurface,
  ModalOverlay,
} from 'react-aria-components';

interface AriaModalProps {
  isOpen: boolean;
  onClose?: (() => void) | undefined;
  title: ReactNode;
  children: ReactNode;
  footer: ReactNode;
  footerClassName?: string;
  testId: string;
  headerContent?: ReactNode;
  closeButton?: boolean;
  isDismissable?: boolean;
  isKeyboardDismissDisabled?: boolean;
  size?: 'lg';
  role?: 'dialog' | 'alertdialog';
  titleAs?: 'h2' | 'h3';
}

interface ModalHeaderProps {
  title: ReactNode;
  titleId: string;
  titleAs?: 'h2' | 'h3';
  headerContent?: ReactNode;
  closeButton?: boolean;
  onClose?: (() => void) | undefined;
}

const ModalHeader = (props: Readonly<ModalHeaderProps>) => {
  const Title = props.titleAs ?? 'h3';
  return (
    <header className='modal-header'>
      {props.headerContent}
      <Title id={props.titleId} className='modal-title'>
        {props.title}
      </Title>
      {props.closeButton ? <ModalCloseButton onClose={props.onClose} /> : null}
    </header>
  );
};

const ModalCloseButton = (
  props: Readonly<{ onClose?: (() => void) | undefined }>,
) => (
  <button
    type='button'
    className='btn-close'
    aria-label='Close dialog'
    onClick={() => props.onClose?.()}
  />
);

const ModalFooter = (props: Readonly<AriaModalProps>) => (
  <footer className={`modal-footer ${props.footerClassName ?? ''}`}>
    {props.footer}
  </footer>
);

interface ModalDialogProps {
  modalProps: Readonly<AriaModalProps>;
  titleId: string;
}

const ModalDialog = (props: Readonly<ModalDialogProps>) => (
  <Dialog
    aria-labelledby={props.titleId}
    data-testid={props.modalProps.testId}
    role={props.modalProps.role ?? 'dialog'}
    className='modal-content'
  >
    <ModalHeader {...props.modalProps} titleId={props.titleId} />
    <div className='modal-body'>{props.modalProps.children}</div>
    <ModalFooter {...props.modalProps} />
  </Dialog>
);

const modalSurfaceClassName = (size: 'lg' | undefined) =>
  ['modal-dialog', size ? `modal-${size}` : ''].filter(Boolean).join(' ');

const AriaModal = (props: Readonly<AriaModalProps>) => {
  const titleId = useId();
  return (
    <ModalOverlay
      isOpen={props.isOpen}
      onOpenChange={(isOpen) => {
        if (!isOpen) props.onClose?.();
      }}
      isDismissable={props.isDismissable ?? false}
      isKeyboardDismissDisabled={props.isKeyboardDismissDisabled ?? true}
      className='modal show d-block'
    >
      <div className='modal-backdrop fade show' aria-hidden='true' />
      <AriaModalSurface className={modalSurfaceClassName(props.size)}>
        <ModalDialog modalProps={props} titleId={titleId} />
      </AriaModalSurface>
    </ModalOverlay>
  );
};

export default AriaModal;
