import type { ReactNode } from 'react';
import Welcome from '../../components/Welcome';
import StandardPathway from '../../components/tiles/StandardPathway';

interface DashboardQuickLinksProps {
  /** Link text for the service pathway card. */
  serviceTitle?: string;
  /** Portal path opened by the service pathway card. */
  servicePath?: string;
  /** Link text for the external feedback pathway card. */
  feedbackTitle?: string;
}

interface DashboardPageLayoutProps {
  isModalOpen: boolean;
  dashboardMessage: ReactNode;
  dashboardInfoMessage: ReactNode;
  organisationSummary: ReactNode;
  children: ReactNode;
}

export const DashboardPageLayout = ({
  isModalOpen,
  dashboardMessage,
  dashboardInfoMessage,
  organisationSummary,
  children,
}: DashboardPageLayoutProps) => (
  <>
    <div aria-live={isModalOpen ? undefined : 'off'}>
      <Welcome />
    </div>
    {dashboardMessage}
    {dashboardInfoMessage}
    <div className='nmi-content-container'>
      <div className='mb-5' aria-live={isModalOpen ? undefined : 'off'}>
        {organisationSummary}
      </div>
      {children}
    </div>
  </>
);

export const DashboardQuickLinks = ({
  serviceTitle = 'Services we offer',
  servicePath = '/services-we-offer',
  feedbackTitle = 'Give us your feedback',
}: DashboardQuickLinksProps = {}) => (
  <section className='dashboard-quick-links mb-5'>
    <h2 className='pt-md-4 mb-3'>Quick links</h2>
    <div>
      <StandardPathway
        type='internal'
        title={serviceTitle}
        linkDescription=' '
        bodyText='The National Measurement Institute (NMI) offers a range of service. Find out more...'
        to={servicePath}
      />
    </div>
    <div>
      <StandardPathway
        type='internal'
        title='Help guide'
        linkDescription=' '
        bodyText='View help guides for common issues and troubleshooting tips'
        to='/help-guide'
      />
    </div>
    <div>
      <StandardPathway
        type='external'
        title={feedbackTitle}
        linkDescription=' '
        bodyText='Your feedback about using the portal is important to us. Please take the time to let us know your experience.'
        linkHref='https://industry.au1.qualtrics.com/jfe/form/SV_9X41DIbsi8FvCQu'
        target='_blank'
      />
    </div>
  </section>
);
