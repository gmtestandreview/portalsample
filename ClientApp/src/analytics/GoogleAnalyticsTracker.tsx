import ReactGA from 'react-ga4';
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import type { GoogleAnalyticsProps } from './types';
import { env } from '../env';

const GoogleAnalytics = ({
  children,
  anonymizeIp,
  testMode,
  sendPageView,
}: Readonly<GoogleAnalyticsProps>) => {
  const location = useLocation();

  useEffect(() => {
    const trackId = env.VITE_GA_TRACKINGID;
    if (trackId && !ReactGA.isInitialized) {
      ReactGA.initialize([
        {
          trackingId: trackId,
          gaOptions: {
            anonymizeIp,
            testMode,
          },
        },
      ]);
    }
  }, [anonymizeIp, testMode]);

  useEffect(() => {
    if (!sendPageView || !ReactGA.isInitialized) return;

    ReactGA.send({
      hitType: 'pageview',
      page: `${location.pathname}${location.search}${location.hash}`,
    });
  }, [sendPageView, location.pathname, location.search, location.hash]);

  return <>{children}</>;
};

export default GoogleAnalytics;
