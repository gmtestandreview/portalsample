'use client';
import {
  OverlayArrow,
  Tooltip as AriaTooltip,
  type TooltipProps as AriaTooltipProps,
  TooltipTrigger as AriaTooltipTrigger,
  type TooltipTriggerComponentProps,
} from 'react-aria-components/Tooltip';
import './Tooltip.css';

export interface TooltipProps extends Omit<AriaTooltipProps, 'children'> {
  children: React.ReactNode;
}

/** Shows contextual information associated with a trigger. */
export const Tooltip = ({ children, ...props }: Readonly<TooltipProps>) => {
  return (
    <AriaTooltip {...props}>
      <OverlayArrow>
        <svg
          aria-hidden='true'
          role='presentation'
          width={8}
          height={8}
          viewBox='0 0 8 8'
        >
          <path d='M0 0 L4 4 L8 0' />
        </svg>
      </OverlayArrow>
      {children}
    </AriaTooltip>
  );
};

export const TooltipTrigger = (
  props: Readonly<TooltipTriggerComponentProps>,
) => {
  return <AriaTooltipTrigger {...props} />;
};
