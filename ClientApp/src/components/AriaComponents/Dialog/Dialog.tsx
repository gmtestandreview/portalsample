'use client';
import {
  Dialog as RACDialog,
  DialogTrigger as RACDialogTrigger,
  type DialogProps,
  type DialogTriggerProps,
} from 'react-aria-components/Dialog';
import './Dialog.css';

/** Renders dialog content with React Aria interaction behavior. */
export const Dialog = (props: Readonly<DialogProps>) => {
  return <RACDialog {...props} />;
};

export const DialogTrigger = (props: Readonly<DialogTriggerProps>) => {
  return <RACDialogTrigger {...props} />;
};

export { Heading } from 'react-aria-components/Dialog';
