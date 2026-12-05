import { Link } from 'react-router';
import { useEffect } from 'react';
import useHtmlTitle from '../../../components/Utilities/useHtmlTitle';
import useBodyClass from '../../../components/Utilities/useBodyClass';
import { useAccountState } from '../../../authentication/hooks';
import FormBanner from '../../../components/forms/FormBanner';
import HeaderIntroText from '../../../components/HeaderIntroText';
import { clearDashboardNotification } from '../../../storage/notification';
import PageContent from '../../../components/PageContent';

/** Shows the confirmation page after an account is created. */
const AccountCreated = () => {
  const account = useAccountState();

  useHtmlTitle('Account created successfully | NMI Services portal');
  useBodyClass('account-created');
  useEffect(() => {
    clearDashboardNotification();
  }, []);

  return (
    <>
      <FormBanner title='Create portal account' showSaveAndExitButton={false} />
      <PageContent>
        <h1 id='page-title' tabIndex={-1}>
          {'Your portal account is ready, '}
          {account?.details?.givenName !== undefined &&
            account.details.givenName}
        </h1>

        <HeaderIntroText>
          Thank you for creating your National Measurement Institute (NMI)
          Services portal account, you can now create and manage services on the
          portal. Continue by clicking &quot;Go to Services We Offer&quot;
          below.
        </HeaderIntroText>
        <div className='d-grid d-md-block'>
          <Link
            data-testid='go-to-services-we-offer-button'
            to='/services-we-offer'
            className='btn btn-primary'
          >
            Go to Services We Offer
          </Link>
        </div>
      </PageContent>
    </>
  );
};

export default AccountCreated;
