import { Container } from 'react-bootstrap';
import type { ReactNode } from 'react';
import Header from '../Header';
import Footer from '../Footer';
import SkipLinks from '../Utilities/skipLinks';
import BackToTopButton from '../Utilities/backToTopButton';
import RouteChangeScrollTop from '../Utilities/routeChangeScrollTop';
import GoogleAnalytics from '../../analytics/GoogleAnalyticsTracker';
import { useRouteAccessibility } from '../../hooks/useRouteAccessibility';

export interface LayoutProps {
  children: ReactNode;
}

/** Renders the shared page shell with navigation links, header, and footer. */
const Layout = ({ children }: Readonly<LayoutProps>) => {
  const { announcement } = useRouteAccessibility();
  return (
    <>
      <SkipLinks />
      <Header />
      <Container fluid id='main' role='main' className='px-0' tabIndex={-1}>
        <GoogleAnalytics anonymizeIp={false} testMode={false} sendPageView>
          {children}
        </GoogleAnalytics>
      </Container>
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
