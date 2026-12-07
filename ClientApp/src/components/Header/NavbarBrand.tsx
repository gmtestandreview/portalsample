import { Link } from 'react-router';

const NavbarBrand = () => (
  <Link
    className='nmi-nav-brand align-self-center me-1'
    to='/'
    title='Return to home page'
  >
    <img alt='National Measurement Institute logo' />
  </Link>
);

export default NavbarBrand;
