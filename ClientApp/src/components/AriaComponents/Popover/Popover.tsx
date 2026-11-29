'use client';
import {
  OverlayArrow,
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps,
} from 'react-aria-components/Popover';
import clsx from 'clsx';
import './Popover.css';

export interface PopoverProps extends Omit<AriaPopoverProps, 'children'> {
  children: React.ReactNode;
  hideArrow?: boolean;
}

/** Renders floating content associated with a trigger. */
export const Popover = ({
  children,
  hideArrow,
  ...props
}: Readonly<PopoverProps>) => {
  return (
    <AriaPopover
      {...props}
      className={clsx('react-aria-Popover', props.className)}
    >
      {({ trigger }) => (
        <>
          {!hideArrow &&
            trigger !== 'MenuTrigger' &&
            trigger !== 'SubmenuTrigger' && (
              <OverlayArrow>
                <svg
                  aria-hidden='true'
                  role='presentation'
                  width={12}
                  height={12}
                  viewBox='0 0 12 12'
                >
                  <path d='M0 0 L6 6 L12 0' />
                </svg>
              </OverlayArrow>
            )}
          {children}
        </>
      )}
    </AriaPopover>
  );
};
