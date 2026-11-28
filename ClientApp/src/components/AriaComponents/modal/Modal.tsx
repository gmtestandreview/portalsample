'use client';
import {
  Modal as RACModal,
  type ModalOverlayProps,
} from 'react-aria-components/Modal';
import './Modal.css';

export const Modal = (props: Readonly<ModalOverlayProps>) => {
  return <RACModal {...props} />;
};
