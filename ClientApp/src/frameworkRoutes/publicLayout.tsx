import { Outlet } from 'react-router';
import Layout from '../components/Layout';

const PublicLayout = () => {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export default PublicLayout;
