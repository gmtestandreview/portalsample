'use client';
import {
  ToggleButtonGroup as RACToggleButtonGroup,
  SelectionIndicator,
  ToggleButton,
  type ToggleButtonProps,
  type ToggleButtonGroupProps,
} from 'react-aria-components/ToggleButtonGroup';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import './SegmentedControl.css';

/** Presents a set of options as a segmented control. */
export const SegmentedControl = (props: Readonly<ToggleButtonGroupProps>) => {
  return (
    <RACToggleButtonGroup
      {...props}
      className='segmented-control button-base'
      data-variant='secondary'
    />
  );
};

export const SegmentedControlItem = (props: Readonly<ToggleButtonProps>) => {
  return (
    <ToggleButton {...props} className='segmented-control-item'>
      {composeRenderProps(props.children, (children) => (
        <>
          <SelectionIndicator
            className='react-aria-SelectionIndicator button-base'
            data-selected
          />
          <span>{children}</span>
        </>
      ))}
    </ToggleButton>
  );
};
