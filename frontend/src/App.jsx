import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';

import Login from './pages/Login';
import Signup from './pages/Signup';
import UpdatePassword from './pages/UpdatePassword';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminStores from './pages/AdminStores';
import AdminUserDetails from './pages/AdminUserDetails';
import StoreList from './pages/StoreList';
import StoreOwnerDashboard from './pages/StoreOwnerDashboard';

function Home() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
  if (user.role === 'NORMAL') return <Navigate to="/stores" replace />;
  return <Navigate to="/store-owner/dashboard" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/update-password" element={<PrivateRoute><UpdatePassword /></PrivateRoute>} />

          <Route path="/admin/dashboard" element={<PrivateRoute roles={['ADMIN']}><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/users" element={<PrivateRoute roles={['ADMIN']}><AdminUsers /></PrivateRoute>} />
          <Route path="/admin/users/:id" element={<PrivateRoute roles={['ADMIN']}><AdminUserDetails /></PrivateRoute>} />
          <Route path="/admin/stores" element={<PrivateRoute roles={['ADMIN']}><AdminStores /></PrivateRoute>} />

          <Route path="/stores" element={<PrivateRoute roles={['NORMAL']}><StoreList /></PrivateRoute>} />

          <Route path="/store-owner/dashboard" element={<PrivateRoute roles={['STORE_OWNER']}><StoreOwnerDashboard /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
