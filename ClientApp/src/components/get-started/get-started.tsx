import { useIsAuthenticated } from '@azure/msal-react';
import { Navigate } from 'react-router';
import useHtmlTitle from '../Utilities/useHtmlTitle';
import useBodyClass from '../Utilities/useBodyClass';
import StandardPathway from '../tiles/StandardPathway';
import InTextLink from '../InTextLink';
import HeaderIntroText from '../HeaderIntroText';
import {
  clearGetStartedNotification,
  getGetStartedNotification,
} from '../../storage/notification';
import NotificationMessage from '../Alert/NotificationMessage';

/** Renders the public start page and its available service pathways. */
const GetStarted = () => {
  const isAuthenticated = useIsAuthenticated();
  useHtmlTitle('NMI Services portal | NMI');
  useBodyClass('home');
  const getStartedNotification = getGetStartedNotification();
  const getStartedMessage = getStartedNotification ? (
    <NotificationMessage
      canClose
      onClose={clearGetStartedNotification}
      {...getStartedNotification}
    />
  ) : null;

  if (isAuthenticated) {
    return <Navigate to='/dashboard' />;
  }

  return (
    <>
      <section className='default-banner-background get-started-hero gs-wrapper'>
        <div className='nmi-content-container'>
          <div className='get-started-hero-grid'>
            <div className='get-started-hero-copy'>
              <h1
                id='page-title-nofocus'
                tabIndex={-1}
                className='banner-title get-started-title'
              >
                {'National Measurement Institute (NMI) '}
                <span className='get-started-service-name'>
                  Services portal
                </span>
              </h1>
              <h2 className='get-started-subheading'>
                Welcome to the NMI Services portal
              </h2>
              <HeaderIntroText className='get-started-intro'>
                The NMI delivers secure, user-friendly and transparent physical
                test and calibration services through the portal.
              </HeaderIntroText>
            </div>
          </div>
        </div>
      </section>
      {getStartedMessage && (
        <div className='nmi-content-container gs-wrapper'>
          {getStartedMessage}
        </div>
      )}
      <div className='nmi-content-container get-started-content'>
        <section className='get-started-benefits'>
          <p className='get-started-benefits-heading'>
            <strong>By using the portal, you can:</strong>
          </p>
          <ul className='get-started-benefits-list'>
            <li>request, receive and accept quotes</li>
            <li>view real-time progress of quote requests and calibrations</li>
            <li>
              access and download calibration reports as soon as they are
              available
            </li>
          </ul>
          <p>
            The NMI plans to expand the portal to deliver other services in
            future.
          </p>
        </section>
        <section className='get-started-pathways'>
          <h2 className='visually-hidden'>
            Please choose from the following options:
          </h2>
          <div className='get-started-pathway'>
            {/* <StandardPathway
                            type='external'
                            title='Create a Digital ID'
                            linkDescription='Find out how to set up your Digital ID'
                            linkHref='https://www.digitalidsystem.gov.au/set-up-your-digital-id'
                            target='_blank'
                        /> */}
            <StandardPathway
              type='internal'
              title='How to set up access'
              bodyText='Step by step guide on setting up access to the NMI Services portal'
              linkDescription='Learn more'
              to='/help-guide/how-to-setup-access'
            />
          </div>
          <div className='get-started-pathway'>
            <StandardPathway
              type='internal'
              title='Log in'
              bodyText='Already have a Digital ID? Log in'
              linkDescription='Continue with Digital ID'
              to='/dashboard'
              digitalIdentity
            />
          </div>
        </section>
        <section className='get-started-digital-id'>
          <div className='get-started-digital-id-copy'>
            <p>
              <InTextLink
                target='_blank'
                href='https://www.digitalidsystem.gov.au'
              >
                Digital ID
              </InTextLink>
              is a safe, secure and convenient way to prove and reuse your
              identity online.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default GetStarted;
