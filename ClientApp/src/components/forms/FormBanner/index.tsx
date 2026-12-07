import { useSyncExternalStore, useState } from 'react';
import {
  Button as AriaButton,
  Disclosure,
  DisclosurePanel,
  Heading,
} from 'react-aria-components';
import { useNavigate } from 'react-router';
import type { FormBannerProps } from './types';
import SaveAndExitButton from '../SaveAndExitButton';
import NavigationButton from '../../Buttons/LinkButton';
import SecondaryButton from '../../Buttons/SecondaryButton';
import SkipLinks from '../../Utilities/skipLinks';
import NavbarMessage from '../../Header/NavbarMessage';

const getRouterLinkVariant = (): 'Link' => 'Link';
const DESKTOP_QUERY = '(min-width: 992px)';

const subscribeToDesktopQuery = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener('change', onChange);
  return () => {
    query.removeEventListener('change', onChange);
  };
};

const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches;
const getServerSnapshot = () => false;

/** Renders the form workflow banner with navigation and save-and-exit controls. */
const FormBanner = ({
  title,
  refTitle,
  subTitle,
  showSaveAndExitButton,
  showGoToDashboardButton,
  discard,
}: Readonly<FormBannerProps>) => {
  const locationOnDiscard = discard?.locationOnDiscard ?? '/';
  const onDiscard = discard?.onDiscard;
  const discardButtonTitle = discard?.discardButtonTitle ?? 'Discard changes';
  const showDiscardButton = discard !== undefined;
  const [isExpanded, setIsExpanded] = useState(false);
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopQuery,
    getDesktopSnapshot,
    getServerSnapshot,
  );

  const navigate = useNavigate();

  const onClick = () => {
    if (onDiscard) {
      onDiscard();
    }

    void navigate(locationOnDiscard);
  };

  return (
    <>
      <SkipLinks />
      <header id='header'>
        <NavbarMessage />
        <nav className='bg-nmi-form-navbar' aria-labelledby='form-banner'>
          <div className='container-lg d-flex align-items-stretch p-0'>
            <div
              id='form-banner'
              className='nmi-form-brand d-flex align-items-center'
            >
              <div className='form-banner-title'>
                <span className='d-block'>
                  {title}
                  {refTitle !== null && refTitle !== '' ? (
                    <span className='ref-title d-block d-sm-inline ms-sm-2 text-nowrap'>
                      {refTitle}
                    </span>
                  ) : null}
                </span>
                {subTitle !== null && subTitle !== '' ? (
                  <span className='org-title d-block'>{subTitle}</span>
                ) : null}
              </div>
            </div>
            {showSaveAndExitButton === true ||
            showDiscardButton ||
            showGoToDashboardButton === true ? (
              <Disclosure
                className='form-banner-disclosure'
                isExpanded={isDesktop || isExpanded}
                onExpandedChange={setIsExpanded}
              >
                <Heading className='form-banner-disclosure-heading'>
                  <AriaButton
                    slot='trigger'
                    aria-label='Toggle navigation'
                    className='form-banner-toggle'
                  >
                    <span aria-hidden='true' className='icon-menu' />
                  </AriaButton>
                </Heading>
                <DisclosurePanel className='form-banner-panel'>
                  <div
                    id='form-navbar'
                    role='toolbar'
                    aria-labelledby='form-navbar-title'
                    className='form-banner-actions'
                  >
                    <h2 id='form-navbar-title' className='visually-hidden'>
                      Form actions
                    </h2>
                    {showSaveAndExitButton === true ? (
                      <SaveAndExitButton />
                    ) : null}
                    {showDiscardButton ? (
                      <SecondaryButton
                        type='button'
                        data-testid='discard-changes-button'
                        onClick={onClick}
                        className='btn-tertiary-colorbg'
                      >
                        <i className='icon-close me-1' aria-hidden='true' />
                        {discardButtonTitle}
                      </SecondaryButton>
                    ) : null}
                    {showGoToDashboardButton === true ? (
                      <div className='d-grid d-lg-block'>
                        {/* LinkButton's `as` prop is component-specific and never becomes the rendered host element; eslint-react 5.20.2 lowercases 'Link' and mistakes it for the void <link> tag */}
                        <NavigationButton
                          data-testid='form-go-to-dashboard-portal-button'
                          to='/dashboard'
                          variant='tertiary-colorbg'
                          as={getRouterLinkVariant()}
                        >
                          <i
                            className='icon-arrow-right me-1'
                            aria-hidden='true'
                          />
                          {'Go to dashboard'}
                        </NavigationButton>
                      </div>
                    ) : null}
                  </div>
                </DisclosurePanel>
              </Disclosure>
            ) : null}
          </div>
        </nav>
      </header>
    </>
  );
};

export default FormBanner;
