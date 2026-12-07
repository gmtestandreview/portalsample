import {
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
} from '@azure/msal-react';
import NavbarBrand from './NavbarBrand';
import UnauthenticatedNavbarItems from './UnauthenticatedNavbarItems';
import AuthenticatedNavbarItems from './AuthenticatedNavbarItems';
import NavbarEnvironment from './NavbarEnvironment';
import NavbarMessage from './NavbarMessage';

/** Renders the portal header with navigation adapted to the user's authentication state. */
const Header = () => (
  <header id='header' data-testid='nmi-header'>
    <NavbarMessage />
    <nav
      id='nmi-nav-menu'
      data-testid='nmi-nav-menu'
      className='navbar navbar-dark bg-nmi-navbar'
      aria-label='Site header'
    >
      <div className='container-lg d-flex align-items-stretch p-0'>
        <NavbarBrand />
        <NavbarEnvironment />
        <div className='navbar-nav nav'>
          <UnauthenticatedTemplate>
            <UnauthenticatedNavbarItems />
          </UnauthenticatedTemplate>
          <AuthenticatedTemplate>
            <AuthenticatedNavbarItems />
          </AuthenticatedTemplate>
        </div>
      </div>
    </nav>
  </header>
);

export default Header;
