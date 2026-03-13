import { Route, Routes } from 'react-router';
import RootLayout from './layouts/RootLayout';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import AuthLayout from './layouts/AuthLayout';
import Home from './pages/public/Home';
import Dashoboard from './pages/admin/Dashoboard';
import Profile from './pages/admin/Profile';
import ChatPage from './pages/admin/ChatPage';
import Register from './pages/auth/Register';
import Login from './pages/auth/Login';
import Notfound from './pages/public/Notfound';

const App = () => {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        {/* Rutas Públicas */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="*" element={<Notfound />} />
        </Route>

        {/* Rutas Private */}
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashoboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="chat" element={<ChatPage />} />
        </Route>

        {/* Rutas Auth */}
        <Route path="auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
      </Route>
    </Routes>
  );
};
export default App;
