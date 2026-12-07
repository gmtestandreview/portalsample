import type { ReactNode } from 'react';
import type { NotificationSeverity } from '../../storage/types';

/**
 * types.ts
 *
 * Type definitions for the Alert component and its variants.
 * Includes props for base alert functionality, as well as specific props for notification messages with severity levels.
 *
 * @module AlertTypes
 * @author Greg M
 * @version 1.0.0
 * @since 2024-06-15
 *
 */

export interface BaseAlertProps {
  /** ID applied to the alert element. */
  id?: string | undefined;
  /** Test identifier rendered as the alert's `data-testid` attribute. */
  testId?: string | undefined;
  /** Message content rendered inside the alert. */
  children?: ReactNode;
  /** Whether the alert includes a close button. */
  canClose?: boolean | undefined;
  /** Callback invoked when the close button dismisses the alert. */
  onClose?: (() => void) | undefined;
  /** Additional CSS classes applied to the alert. */
  className?: string | undefined;
  /** Visual style passed to the underlying alert component. */
  variant?: string | undefined;
  /** Accessible role override for the alert. */
  role?: string | undefined;
  /** Live announcement setting; each variant supplies a default. */
  ariaLive?: 'off' | 'polite' | 'assertive' | undefined;
  /** Tab order value for alerts that need programmatic focus. */
  tabIndex?: number | undefined;
}

export type AlertProps = Omit<BaseAlertProps, 'variant'>;

export interface NotificationMessageProps {
  /** ID applied to the selected alert variant. */
  id?: string | undefined;
  /** Notification text or content displayed beside the severity icon. */
  message?: ReactNode;
  /** Severity used to select the alert variant, icon, role, and live setting. */
  severity?: NotificationSeverity | undefined;
  /** Whether the selected alert includes a close button. */
  canClose?: boolean | undefined;
  /** Callback invoked when the selected alert is dismissed. */
  onClose?: (() => void) | undefined;
  /** Accessible role override for the selected alert. */
  role?: string | undefined;
  /** Live announcement setting override for the selected alert. */
  ariaLive?: 'off' | 'polite' | 'assertive' | undefined;
}
