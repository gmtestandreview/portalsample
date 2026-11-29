'use client';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import {
  ToggleButton as RACToggleButton,
  type ToggleButtonProps as RACToggleButtonProps,
} from 'react-aria-components/ToggleButton';
import './ToggleButton.css';

interface ToggleButtonProps extends RACToggleButtonProps {
  /**
   * The visual style of the button (Vanilla CSS implementation specific).
   *
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'quiet';
}

/** Renders a button with a toggled or untoggled state. */
export const ToggleButton = (props: Readonly<ToggleButtonProps>) => {
  return (
    <RACToggleButton
      {...props}
      className='react-aria-ToggleButton button-base'
      data-variant={props.variant ?? 'primary'}
    >
      {composeRenderProps(props.children, (children) => (
        <span>{children}</span>
      ))}
    </RACToggleButton>
  );
};
