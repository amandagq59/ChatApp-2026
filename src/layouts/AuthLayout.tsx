import { Navigate, Outlet } from 'react-router';
import { useSigninCheck } from 'reactfire';

const AuthLayout = () => {
  const { status, data: singInCheckResult, hasEmitted } = useSigninCheck();
  if (status === 'loading' || !hasEmitted) {
    return <div>Loading...</div>;
  }

  if (singInCheckResult.signedIn) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};
export default AuthLayout;
