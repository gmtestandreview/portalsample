import type { ReactNode } from 'react';

export interface RouteLeavingGuardProps {
  /** Enables the unsaved-changes prompt when navigation would leave the route. */
  when?: boolean;
  /** Heading content displayed in the confirmation prompt. */
  title?: ReactNode;
  /** Explanatory content displayed below the prompt heading. */
  body?: ReactNode;
  /** Content for the action that cancels navigation and stays on the route. */
  cancelBtn?: ReactNode;
  /** Content for the action that confirms navigation away from the route. */
  confirmBtn?: ReactNode;
  /** Runs just before a confirmed navigation proceeds, e.g. to clear form errors. */
  onProceed?: () => void;
}
