'use client';
import {
  ToggleButtonGroup as RACToggleButtonGroup,
  type ToggleButtonGroupProps,
} from 'react-aria-components/ToggleButtonGroup';
import './ToggleButtonGroup.css';

/** Groups toggle buttons for related actions or choices. */
export const ToggleButtonGroup = (props: Readonly<ToggleButtonGroupProps>) => {
  return <RACToggleButtonGroup {...props} />;
};
