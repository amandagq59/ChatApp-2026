import { Navigate, Outlet } from 'react-router';
import { useSigninCheck } from 'reactfire';

const AdminLayout = () => {
  const { status, data: singInCheckResult, hasEmitted } = useSigninCheck();

  if (status === 'loading' || !hasEmitted) {
    return <div>Loading...</div>;
  }

  if (!singInCheckResult.signedIn) {
    return <Navigate to="/auth/login" />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};
export default AdminLayout;
