import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

import { useAuth } from 'reactfire';

const Register = () => {
  const auth = useAuth();
  const handleClickgGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      console.log('usuario registrado')
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.log(error)
    }
  };
  return (
    <div>
      <h1>Register</h1>
      <button onClick={handleClickgGoogle}>Entrar con google</button>
    </div>
  );
};

export default Register;
