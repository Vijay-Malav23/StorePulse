import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ShieldCheck, Store, ShoppingBag, ArrowRight, AlertCircle } from 'lucide-react';

const roleToHome = {
  ADMIN: '/admin/dashboard',
  NORMAL: '/stores',
  STORE_OWNER: '/store-owner/dashboard',
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      navigate(roleToHome[res.data.user.role] || '/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    }
  }

  function fillDemo(demoEmail, demoPassword) {
    setEmail(demoEmail);
    setPassword(demoPassword);
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-card-header">
          <div className="auth-card-icon">
            <Lock size={24} />
          </div>
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Log in to manage stores or rate your favorite local spots.</p>
        </div>

        {error && (
          <div className="error-banner">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <div className="demo-row">
          <div className="demo-chip" onClick={() => fillDemo('admin@storepulse.com', 'Admin@1234')}>
            <span className="demo-chip-icon"><ShieldCheck size={18} /></span>
            <span>Admin Demo</span>
          </div>
          <div className="demo-chip" onClick={() => fillDemo('owner1@example.com', 'Owner@123')}>
            <span className="demo-chip-icon"><Store size={18} /></span>
            <span>Owner Demo</span>
          </div>
          <div className="demo-chip" onClick={() => fillDemo('amit@example.com', 'Amit@1234')}>
            <span className="demo-chip-icon"><ShoppingBag size={18} /></span>
            <span>Shopper Demo</span>
          </div>
        </div>
        <div className="divider">or sign in with credentials</div>

        <div className="form-group">
          <label>Email Address</label>
          <div className="input-with-icon">
            <Mail size={18} className="input-icon" />
            <input
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Password</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit">
          Sign In <ArrowRight size={18} />
        </button>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Create one now</Link>
        </p>
      </form>
    </div>
  );
}
