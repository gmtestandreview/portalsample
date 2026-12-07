import type { ReactNode } from 'react';

export interface GoogleAnalyticsProps {
  /** Portal content rendered while the analytics provider tracks page activity. */
  children: ReactNode;
  /** Removes the visitor's IP address from analytics data when supported by Google Analytics. */
  anonymizeIp: boolean;
  /** Enables Google Analytics test mode instead of normal collection. */
  testMode: boolean;
  /** Sends a page-view event when the current route changes. */
  sendPageView: boolean;
}
