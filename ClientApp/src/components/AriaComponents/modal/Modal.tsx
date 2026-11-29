'use client';
import {
  Modal as RACModal,
  type ModalOverlayProps,
} from 'react-aria-components/Modal';
import './Modal.css';

/** Renders modal content in an overlay above the current page. */
export const Modal = (props: Readonly<ModalOverlayProps>) => {
  return <RACModal {...props} />;
};
