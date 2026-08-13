import { useState } from 'react';
import api from '../api/axios';
import { KeyRound, Lock, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function UpdatePassword() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const res = await api.put('/auth/update-password', { currentPassword, newPassword });
      setMessage(res.data.message || 'Password updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update password');
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-card-header">
          <div className="auth-card-icon">
            <KeyRound size={24} />
          </div>
          <h2>Update Password</h2>
          <p className="auth-subtitle">Ensure your account stays secure by picking a strong password.</p>
        </div>

        {error && (
          <div className="error-banner">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}
        {message && (
          <div className="success-banner">
            <CheckCircle2 size={18} />
            <span>{message}</span>
          </div>
        )}

        <div className="form-group">
          <label>Current Password</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input
              type="password"
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>New Password (8-16 chars, 1 upper, 1 special)</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={8}
              maxLength={16}
            />
          </div>
        </div>

        <button type="submit">
          Update Password <ArrowRight size={18} />
        </button>
      </form>
    </div>
  );
}
