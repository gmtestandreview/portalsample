import { useAccountState } from '../../authentication/hooks';

/** Shows a personalized welcome message using the signed-in account details. */
const Welcome = () => {
  const accountContext = useAccountState();
  const givenName = accountContext?.details?.givenName;

  return (
    <section
      className='welcome-banner-background gs-wrapper'
      data-testid='welcome-banner'
    >
      <div className='nmi-content-container welcome-banner-container'>
        <div className='welcome-banner-grid'>
          <div
            className='welcome-banner-copy'
            data-testid='welcome-banner-username'
          >
            <h1
              id='page-title-nofocus'
              tabIndex={-1}
              className='banner-title welcome-title'
              aria-label={givenName ? `Welcome ${givenName}` : 'Welcome'}
            >
              <span className='welcome-title-line'>Welcome</span>
              {givenName ? (
                <span className='welcome-title-line'>{givenName}</span>
              ) : null}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
