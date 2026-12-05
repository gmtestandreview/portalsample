import type { ReactNode } from 'react';
import type { NotificationSeverity } from '../../storage/types';

export interface NotificationMessageProps {
  id?: string;
  message: string | ReactNode | Element;
  severity: NotificationSeverity;
  canClose?: boolean;
  autoHideDuration?: number;
  onClose?: () => void;
  onExited?: () => void;
  isSummary?: boolean;
  role?: 'alert' | 'status' | null;
  ariaLive?: 'polite' | 'assertive' | null;
}
