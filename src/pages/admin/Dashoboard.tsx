import { useAuth, useUser } from 'reactfire';

const Dashoboard = () => {
  const auth = useAuth();
  const { data: user } = useUser();

  return (
    <>
      <div>Dashoboard</div>
      <p>Welcome, {user?.displayName || 'Guest'}</p>
      <p>Email: {user?.email || 'not proviver1'}</p>
    </>
  );
};
export default Dashoboard;
