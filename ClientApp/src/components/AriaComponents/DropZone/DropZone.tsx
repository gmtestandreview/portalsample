'use client';
import {
  type DropZoneProps,
  DropZone as RACDropZone,
} from 'react-aria-components/DropZone';
import './DropZone.css';

/** Defines an accessible area for dropping files. */
export const DropZone = (props: Readonly<DropZoneProps>) => {
  return <RACDropZone {...props} />;
};

export { Text } from 'react-aria-components/DropZone';
