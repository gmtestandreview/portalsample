'use client';
import {
  ToggleButtonGroup as RACToggleButtonGroup,
  type ToggleButtonGroupProps,
} from 'react-aria-components/ToggleButtonGroup';
import './ToggleButtonGroup.css';

export const ToggleButtonGroup = (props: Readonly<ToggleButtonGroupProps>) => {
  return <RACToggleButtonGroup {...props} />;
};
