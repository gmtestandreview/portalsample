import { useState } from 'react';
import type { ReactNode } from 'react';
import type { AlertProps, BaseAlertProps } from './types';
import { omitUndefined } from '../../utils/omitUndefined';

/**
 * Internal AlertMessage Component
 *
 * A reusable alert message component that handles visibility and ARIA live announcements.
 * This component is used internally by the specific alert variants (AlertSuccess, AlertInfo, AlertWarning, AlertError).
 * handles the visibility state and provides a consistent structure for all alert types.
 *
 * @internal Use the exported Alert variant components (AlertSuccess, AlertInfo, etc.) instead.
 * @param {BaseAlertProps} props - Component props
 * @returns {JSX.Element} Rendered alert element
 *
 */

const useAlertDismissal = (children: ReactNode, onClose?: () => void) => {
  const [dismissed, setDismissed] = useState<{ content: ReactNode } | null>(
    null,
  );
  const dismiss = () => {
    onClose?.();
    setDismissed({ content: children });
  };

  return {
    isVisible: dismissed === null || dismissed.content !== children,
    dismiss,
  };
};

const buildAlertClassName = (props: Readonly<BaseAlertProps>) => {
  const alertClassName = [
    'alert',
    props.variant ? `alert-${props.variant}` : '',
    props.canClose ? 'alert-dismissible' : '',
    'alert-layout',
    props.className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
  return alertClassName;
};

const AlertCloseButton = (props: Readonly<{ onClose: () => void }>) => (
  <button
    type='button'
    className='alert-close-button'
    aria-label='Close alert'
    onClick={props.onClose}
  >
    <i className='icon-close' aria-hidden='true' />
  </button>
);

const AlertSurface = (
  props: Readonly<BaseAlertProps & { className: string; dismiss: () => void }>,
) => (
  <div
    {...omitUndefined({
      id: props.id,
      'data-testid': props.testId,
      role: props.role,
      tabIndex: props.tabIndex,
    })}
    className={props.className}
    aria-live={props.ariaLive ?? 'polite'}
  >
    {props.children}
    {props.canClose ? <AlertCloseButton onClose={props.dismiss} /> : null}
  </div>
);

const AlertMessage = (props: Readonly<BaseAlertProps>) => {
  const { isVisible, dismiss } = useAlertDismissal(
    props.children,
    props.onClose,
  );
  if (!isVisible) return null;
  return (
    <AlertSurface
      {...props}
      className={buildAlertClassName(props)}
      dismiss={dismiss}
    />
  );
};

/**
 * AlertSuccess Component
 *
 * Displays a success message with green styling and polite ARIA live announcement.
 * Use for confirming successful operations (form submission, save completed, etc.).
 *
 * @param {AlertProps} props - Component props
 * @param {React.ReactNode} props.children - Alert message content
 * @param {string} [props.id] - Unique identifier for the alert
 * @param {string} [props.testId] - Data-testid for testing
 * @param {boolean} [props.canClose] - Show close button (default: false)
 * @param {Function} [props.onClose] - Callback when alert is dismissed
 * @param {string} [props.className] - Additional CSS classes
 *
 * @example
 * <AlertSuccess>
 *   Form submitted successfully!
 * </AlertSuccess>
 *
 * @returns {JSX.Element} Green success alert
 */
export const AlertSuccess = (props: Readonly<AlertProps>) => (
  <AlertMessage variant='success' role='alert' ariaLive='polite' {...props} />
);

/**
 * AlertInfo Component
 *
 * Displays informational messages with blue styling and polite ARIA live announcement.
 * Use for general information that doesn't require immediate action.
 *
 * @param {AlertProps} props - Component props
 * @param {React.ReactNode} props.children - Alert message content
 * @param {string} [props.id] - Unique identifier for the alert
 * @param {string} [props.testId] - Data-testid for testing
 * @param {boolean} [props.canClose] - Show close button (default: false)
 * @param {Function} [props.onClose] - Callback when alert is dismissed
 * @param {string} [props.className] - Additional CSS classes
 *
 * @example
 * <AlertInfo>
 *   Your profile will be updated within 24 hours.
 * </AlertInfo>
 *
 * @returns {JSX.Element} Blue information alert
 */
export const AlertInfo = (props: Readonly<AlertProps>) => (
  <AlertMessage variant='info' role='status' ariaLive='polite' {...props} />
);

/**
 * AlertWarning Component
 *
 * Displays warning messages with yellow styling and polite ARIA live announcement.
 * Use for cautionary information that requires user attention (unsaved changes, deprecated features, etc.).
 *
 * @param {AlertProps} props - Component props
 * @param {React.ReactNode} props.children - Alert message content
 * @param {string} [props.id] - Unique identifier for the alert
 * @param {string} [props.testId] - Data-testid for testing
 * @param {boolean} [props.canClose] - Show close button (default: false)
 * @param {Function} [props.onClose] - Callback when alert is dismissed
 * @param {string} [props.className] - Additional CSS classes
 *
 * @example
 * <AlertWarning canClose onClose={handleDismiss}>
 *   You have unsaved changes. Please save before leaving.
 * </AlertWarning>
 *
 * @returns {JSX.Element} Yellow warning alert
 */
export const AlertWarning = (props: Readonly<AlertProps>) => (
  <AlertMessage variant='warning' role='alert' ariaLive='polite' {...props} />
);

/**
 * AlertError Component
 *
 * Displays error messages with red styling and assertive ARIA live announcement.
 * Use for critical errors that require immediate user action (validation failures, failed operations, etc.).
 * Assertive announcement ensures screen readers interrupt current speech.
 *
 * @param {AlertProps} props - Component props
 * @param {React.ReactNode} props.children - Alert message content
 * @param {string} [props.id] - Unique identifier for the alert
 * @param {string} [props.testId] - Data-testid for testing
 * @param {boolean} [props.canClose] - Show close button (default: false)
 * @param {Function} [props.onClose] - Callback when alert is dismissed
 * @param {string} [props.className] - Additional CSS classes
 *
 * @example
 * <AlertError role="alert">
 *   Failed to save form. Please check your connection and try again.
 * </AlertError>
 *
 * @returns {JSX.Element} Red error alert with assertive announcement
 */
export const AlertError = (props: Readonly<AlertProps>) => (
  <AlertMessage variant='danger' role='alert' ariaLive='assertive' {...props} />
);

/** Displays neutral information without announcing static content. */
export const AlertBasic = (props: Readonly<AlertProps>) => (
  <AlertMessage variant='basic' role='status' ariaLive='off' {...props} />
);
