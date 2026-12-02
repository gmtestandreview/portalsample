import type { ReactNode } from 'react';

export interface GoogleAnalyticsProps {
  children: ReactNode;
  anonymizeIp: boolean;
  testMode: boolean;
  sendPageView: boolean;
}
