import type { ReactNode } from 'react';

export interface AuthenticatedElementProps {
  /** Content rendered after authentication and precondition checks succeed. */
  children?: ReactNode;
  /** Whether the authenticated layout includes the shared header and footer. */
  displayHeaderAndFooter?: boolean;
}
