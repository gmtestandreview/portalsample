import type { MouseEventHandler, ReactNode } from 'react';
import { orIfEmpty } from '../../../utils/orIfEmpty';
import PrimaryButton from '../../Buttons/PrimaryButton';

export type IntentButtonChildren =
  | string
  | ((onClick: MouseEventHandler<HTMLButtonElement>) => ReactNode);

export interface IntentButtonProps {
  /** Optional text or render function for custom button content. */
  children?: IntentButtonChildren;
  /** Handles activation of the button. */
  onClick: MouseEventHandler<HTMLButtonElement>;
  /** Test identifier applied to the rendered button. */
  testId: string;
  /** Default visible label when custom children are not supplied. */
  label: string;
  /** CSS classes applied to the rendered button. */
  className: string;
  /** Selects the primary-button colour treatment. */
  mode?: 'dark' | 'light';
}

/**
 * Presentation shared by the save and submit controls of every form shell:
 * a default primary button, or the caller's render prop given the click handler.
 */
const IntentButton = ({
  children,
  onClick,
  testId,
  label,
  className,
  mode,
}: Readonly<IntentButtonProps>) => {
  if (
    children === undefined ||
    typeof children === 'string' ||
    typeof children !== 'function'
  ) {
    return (
      <PrimaryButton
        data-testid={testId}
        onClick={onClick}
        className={className}
        {...(mode === undefined ? {} : { mode })}
      >
        {orIfEmpty(children, label)}
      </PrimaryButton>
    );
  }

  return <>{children(onClick)}</>;
};

export default IntentButton;
