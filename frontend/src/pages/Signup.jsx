import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { User, Mail, MapPin, Lock, UserPlus, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/signup', form);
      setSuccess('Account created successfully! Redirecting to sign in...');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      const msg = err.response?.data?.errors
        ? err.response.data.errors.map((x) => x.msg).join(', ')
        : err.response?.data?.message || 'Signup failed';
      setError(msg);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-card-header">
          <div className="auth-card-icon">
            <UserPlus size={24} />
          </div>
          <h2>Join StorePulse</h2>
          <p className="auth-subtitle">Create your free account to discover and rate local stores.</p>
        </div>

        {error && (
          <div className="error-banner">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="success-banner">
            <CheckCircle2 size={18} />
            <span>{success}</span>
          </div>
        )}

        <div className="form-group">
          <label>Full Name (20-60 characters)</label>
          <div className="input-with-icon">
            <User size={18} className="input-icon" />
            <input
              placeholder="e.g. Ramesh Chandra Testing User Name"
              value={form.name}
              onChange={update('name')}
              required
              minLength={20}
              maxLength={60}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <div className="input-with-icon">
            <Mail size={18} className="input-icon" />
            <input
              type="email"
              placeholder="ramesh@example.com"
              value={form.email}
              onChange={update('email')}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Address (max 400 characters)</label>
          <div className="input-with-icon">
            <MapPin size={18} className="input-icon" style={{ top: 16 }} />
            <textarea
              placeholder="Enter your home or street address"
              value={form.address}
              onChange={update('address')}
              maxLength={400}
              required
              rows={2}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Password (8-16 chars, 1 upper, 1 special)</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input
              type="password"
              placeholder="e.g. Ramesh@1234"
              value={form.password}
              onChange={update('password')}
              required
              minLength={8}
              maxLength={16}
            />
          </div>
        </div>

        <button type="submit">
          Create Account <ArrowRight size={18} />
        </button>

        <p className="auth-footer">
          Already registered? <Link to="/login">Sign in here</Link>
        </p>
      </form>
    </div>
  );
}
