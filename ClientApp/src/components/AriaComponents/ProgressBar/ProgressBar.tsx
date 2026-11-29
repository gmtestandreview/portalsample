'use client';
import {
  ProgressBar as AriaProgressBar,
  type ProgressBarProps as AriaProgressBarProps,
} from 'react-aria-components/ProgressBar';
import type { CSSProperties } from 'react';
import { Label } from '../Form/Form';
import './ProgressBar.css';

export interface ProgressBarProps extends AriaProgressBarProps {
  label?: string;
}

/** Shows progress toward completion with an accessible progress indicator. */
export const ProgressBar = ({
  label,
  ...props
}: Readonly<ProgressBarProps>) => {
  return (
    <AriaProgressBar {...props}>
      {({ percentage, valueText, isIndeterminate }) => (
        <>
          <Label>{label}</Label>
          <span className='value'>{valueText}</span>
          <div className='track inset'>
            <div
              className='fill'
              style={
                {
                  '--percent': String(isIndeterminate ? 100 : percentage) + '%',
                } as CSSProperties & { '--percent': string }
              }
            />
          </div>
        </>
      )}
    </AriaProgressBar>
  );
};
