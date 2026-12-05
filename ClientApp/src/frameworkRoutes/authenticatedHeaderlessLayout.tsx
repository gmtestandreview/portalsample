import { Outlet } from 'react-router';
import AuthenticatedElement from '../authentication/AuthenticatedElement';

const AuthenticatedHeaderlessLayout = () => {
  return (
    <AuthenticatedElement displayHeaderAndFooter={false}>
      <Outlet />
    </AuthenticatedElement>
  );
};

export default AuthenticatedHeaderlessLayout;
