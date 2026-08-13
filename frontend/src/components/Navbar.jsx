import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, ShieldCheck, Store, ShoppingBag, KeyRound, LogOut, LayoutDashboard, Users } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  if (!user) return null;

  const roleConfig = {
    ADMIN: { label: 'Admin', icon: <ShieldCheck size={13} />, color: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
    STORE_OWNER: { label: 'Store Owner', icon: <Store size={13} />, color: 'linear-gradient(135deg, #38bdf8, #0284c7)' },
    NORMAL: { label: 'Shopper', icon: <ShoppingBag size={13} />, color: 'linear-gradient(135deg, #10b981, #059669)' },
  };

  const currentRole = roleConfig[user.role] || roleConfig.NORMAL;
  const initial = user.name ? user.name.charAt(0).toUpperCase() : 'U';

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon"><Sparkles size={22} /></span> StorePulse
      </div>
      <div className="navbar-links">
        {user.role === 'ADMIN' && (
          <>
            <Link to="/admin/dashboard" className={isActive('/admin/dashboard')}>
              <LayoutDashboard size={16} /> Dashboard
            </Link>
            <Link to="/admin/users" className={isActive('/admin/users')}>
              <Users size={16} /> Users
            </Link>
            <Link to="/admin/stores" className={isActive('/admin/stores')}>
              <Store size={16} /> Stores
            </Link>
          </>
        )}
        {user.role === 'NORMAL' && (
          <Link to="/stores" className={isActive('/stores')}>
            <Store size={16} /> Stores
          </Link>
        )}
        {user.role === 'STORE_OWNER' && (
          <Link to="/store-owner/dashboard" className={isActive('/store-owner/dashboard')}>
            <LayoutDashboard size={16} /> Dashboard
          </Link>
        )}
        <Link to="/update-password" className={isActive('/update-password')}>
          <KeyRound size={16} /> Password
        </Link>

        <div className="navbar-user-profile">
          <div className="user-avatar" style={{ background: currentRole.color }}>
            {initial}
          </div>
          <div className="user-details">
            <span className="user-name">{user.name}</span>
            <span className="role-badge">
              {currentRole.icon} {currentRole.label}
            </span>
          </div>
        </div>

        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={15} /> Logout
        </button>
      </div>
    </nav>
  );
}
