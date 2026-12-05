import { Outlet } from 'react-router';
import AuthenticatedElement from '../authentication/AuthenticatedElement';

const AuthenticatedLayout = () => {
  return (
    <AuthenticatedElement>
      <Outlet />
    </AuthenticatedElement>
  );
};

export default AuthenticatedLayout;
