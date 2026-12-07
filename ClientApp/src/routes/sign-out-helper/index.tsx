import useBodyClass from '../../components/Utilities/useBodyClass';
import useHtmlTitle from '../../components/Utilities/useHtmlTitle';
import BodyText from '../../components/BodyText';
import LinkButton from '../../components/Buttons/LinkButton';

const SignoutHelper = () => {
  useHtmlTitle('NMI Services portal | NMI');
  useBodyClass('home');

  return (
    <main className='container sign-out-helper'>
      <div className='sign-out-helper__section mt-5 mb-3'>
        <h1 id='page-title-nofocus' tabIndex={-1} className='banner-title mb-0'>
          Warning: To complete your log out, close your browser window
        </h1>
      </div>
      <div className='sign-out-helper__section'>
        <BodyText>
          Please close your browser in order to complete the Digital ID log out.
        </BodyText>
      </div>
      <div className='sign-out-helper__section'>
        <LinkButton
          as='a'
          variant='primary'
          data-testid='back-to-nmi-org-button'
          className='ms-md-auto'
          href='https://measurement.gov.au'
        >
          Exit portal
        </LinkButton>
      </div>
    </main>
  );
};

export default SignoutHelper;
