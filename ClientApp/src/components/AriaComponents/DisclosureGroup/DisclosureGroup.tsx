'use client';
import {
  DisclosureGroup as RACDisclosureGroup,
  type DisclosureGroupProps,
} from 'react-aria-components/DisclosureGroup';
import './DisclosureGroup.css';

/** Groups related disclosures that users can expand or collapse. */
export const DisclosureGroup = (props: Readonly<DisclosureGroupProps>) => {
  return <RACDisclosureGroup {...props} />;
};
