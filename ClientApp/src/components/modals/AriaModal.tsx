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
    <header className='nmi-modal__header'>
      {props.headerContent}
      <Title id={props.titleId} className='nmi-modal__title'>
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
    className='nmi-modal__close-button'
    aria-label='Close dialog'
    onClick={() => props.onClose?.()}
  >
    <i className='icon-close' aria-hidden='true' />
  </button>
);

const ModalFooter = (props: Readonly<AriaModalProps>) => (
  <footer className={`nmi-modal__footer ${props.footerClassName ?? ''}`}>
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
    className='nmi-modal__content'
  >
    <ModalHeader {...props.modalProps} titleId={props.titleId} />
    <div className='nmi-modal__body'>{props.modalProps.children}</div>
    <ModalFooter {...props.modalProps} />
  </Dialog>
);

const modalSurfaceClassName = (size: 'lg' | undefined) =>
  size === undefined
    ? 'nmi-modal__surface'
    : 'nmi-modal__surface nmi-modal__surface--lg';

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
      className='nmi-modal'
    >
      <div className='nmi-modal__backdrop' aria-hidden='true' />
      <AriaModalSurface className={modalSurfaceClassName(props.size)}>
        <ModalDialog modalProps={props} titleId={titleId} />
      </AriaModalSurface>
    </ModalOverlay>
  );
};

export default AriaModal;
