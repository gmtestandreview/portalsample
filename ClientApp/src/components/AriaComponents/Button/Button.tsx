'use client';
import {
  Button as RACButton,
  type ButtonProps as RACButtonProps,
} from 'react-aria-components/Button';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { ProgressCircle } from '../ProgressCircle/ProgressCircle';
import './Button.css';

interface ButtonProps extends RACButtonProps {
  /**
   * The visual style of the button (Vanilla CSS implementation specific).
   *
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'quiet';
}

/** Renders a button with React Aria interaction behavior. */
export const Button = (props: Readonly<ButtonProps>) => {
  return (
    <RACButton
      {...props}
      className='react-aria-Button button-base'
      data-variant={props.variant ?? 'primary'}
    >
      {composeRenderProps(props.children, (children, { isPending }) => (
        <>
          {!isPending && children}
          {isPending && (
            <ProgressCircle aria-label='Saving...' isIndeterminate />
          )}
        </>
      ))}
    </RACButton>
  );
};
