import {
  Button,
  Menu,
  MenuItem,
  MenuTrigger,
  Popover,
  RouterProvider,
} from 'react-aria-components';
import { useNavigate } from 'react-router';
import { trackGAEvent } from '../../analytics/GoogleAnalytics';
import { useAccountState } from '../../authentication/hooks';
import { useModalDispatch } from '../modals/ModalContext';

const DisplayUserAndOrgName = () => {
  const account = useAccountState();
  return (
    <>
      <span className='d-block user-name fw-bold text-break'>
        <span className='visually-hidden'>{'User signed in as: '}</span>
        {account?.details?.givenName} {account?.details?.familyName}
        <span className='visually-hidden'>,</span>
      </span>
      <span className='d-block org-name text-break'>
        {!!account?.details?.trading && account.details.trading}
        {!!account?.details?.trading && !!account.details.branch && ' - '}
        {!!account?.details?.branch && account.details.branch}
      </span>
      <span className='d-block org-name text-break'>
        {account?.details?.organisation}
      </span>
    </>
  );
};

const AuthenticatedNavbarItems = () => {
  const accountState = useAccountState();
  const modalDispatch = useModalDispatch();
  const navigate = useNavigate();

  if (!accountState?.details?.email) {
    return null;
  }

  const onShowBranchSelectorClick = () => {
    modalDispatch?.setShowBranchSelector(true);
  };

  return (
    <div className='dropdown user-menu-container'>
      <RouterProvider navigate={(path) => void navigate(path)}>
        <MenuTrigger>
          <Button
            id='user-menu'
            className='dropdown-toggle'
            aria-label='Current user settings menu'
          >
            <span className='d-none d-md-block text-end me-2'>
              <DisplayUserAndOrgName />
            </span>
          </Button>
          <Popover
            data-testid='user-menu-dropdown'
            placement='bottom end'
            className='dropdown-menu show dropdown-menu-dark user-menu-popover'
          >
            <>
              <div className='d-block d-md-none dropdown-item-text'>
                <DisplayUserAndOrgName />
              </div>
              <Menu aria-label='Current user settings menu'>
                <MenuItem
                  className='dropdown-item'
                  href={`/update-organisation/${accountState.details.defaultOrganisationId ?? ''}`}
                  onAction={() => {
                    trackGAEvent('Manage organisation');
                  }}
                >
                  Manage organisation
                </MenuItem>
                <MenuItem
                  className='dropdown-item'
                  href='/dashboard#0'
                  onAction={() => {
                    onShowBranchSelectorClick();
                    trackGAEvent('Manage branch/location');
                  }}
                >
                  Add or manage branch/location
                </MenuItem>
                <MenuItem
                  className='dropdown-item'
                  href='/update-contact'
                  onAction={() => {
                    trackGAEvent('Manage contact');
                  }}
                >
                  My contact details
                </MenuItem>
                <MenuItem
                  className='dropdown-item'
                  href='/sign-out'
                  onAction={() => {
                    trackGAEvent('sign out');
                  }}
                >
                  Log out
                </MenuItem>
              </Menu>
            </>
          </Popover>
        </MenuTrigger>
      </RouterProvider>
    </div>
  );
};

export default AuthenticatedNavbarItems;
