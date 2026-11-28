'use client';
import {
  DisclosureGroup as RACDisclosureGroup,
  type DisclosureGroupProps,
} from 'react-aria-components/DisclosureGroup';
import './DisclosureGroup.css';

export const DisclosureGroup = (props: Readonly<DisclosureGroupProps>) => {
  return <RACDisclosureGroup {...props} />;
};
