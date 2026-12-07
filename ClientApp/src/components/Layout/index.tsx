import type { ReactNode } from 'react';
import Header from '../Header';
import Footer from '../Footer';
import SkipLinks from '../Utilities/skipLinks';
import BackToTopButton from '../Utilities/backToTopButton';
import RouteChangeScrollTop from '../Utilities/routeChangeScrollTop';
import GoogleAnalytics from '../../analytics/GoogleAnalyticsTracker';
import { useRouteAccessibility } from '../../hooks/useRouteAccessibility';

export interface LayoutProps {
  /** Page content rendered between the shared header and footer. */
  children: ReactNode;
}

/** Renders the shared page shell with navigation links, header, and footer. */
const Layout = ({ children }: Readonly<LayoutProps>) => {
  const { announcement } = useRouteAccessibility();
  return (
    <>
      <SkipLinks />
      <Header />
      <main id='main' className='portal-main' tabIndex={-1}>
        <GoogleAnalytics anonymizeIp={false} testMode={false} sendPageView>
          {children}
        </GoogleAnalytics>
      </main>
      <Footer />
      <BackToTopButton />
      <span className='visually-hidden' role='status' aria-live='polite'>
        {announcement}
      </span>
      <RouteChangeScrollTop />
    </>
  );
};

export default Layout;
