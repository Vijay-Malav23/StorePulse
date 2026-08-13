import { useEffect, useState } from 'react';
import api from '../api/axios';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';
import { Store, Star, MessageSquare, User, Sparkles, AlertCircle } from 'lucide-react';

export default function StoreOwnerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  useEffect(() => {
    api.get('/store-owner/dashboard').then((res) => setData(res.data));
  }, []);

  if (!data) return <div className="page">Loading store insights...</div>;

  if (!data.store) {
    return (
      <div className="page">
        <div className="empty-state" style={{ background: 'var(--card)', borderRadius: 'var(--radius)', border: '1px solid var(--card-border)', marginTop: 40 }}>
          <div className="empty-icon">
            <Store size={32} />
          </div>
          <div className="empty-title">No store linked yet</div>
          <div className="empty-desc">
            Your store owner account is active! Please contact an Administrator to link your registered store email (<strong>{user?.email}</strong>).
          </div>
        </div>
      </div>
    );
  }

  const avgRatingNum = Number(data.averageRating) || 0;

  return (
    <div className="page">
      <div className="welcome-banner">
        <h2>
          <Store size={26} style={{ color: 'var(--accent-2)' }} />
          {getTimeGreeting()}, {user?.name?.split(' ')[0]}!
        </h2>
        <p>Performance and customer feedback insights for <strong>{data.store.name}</strong> ({data.store.address}).</p>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)', borderColor: 'rgba(245, 158, 11, 0.35)', color: '#fbbf24' }}>
            <Star size={26} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{avgRatingNum > 0 ? avgRatingNum.toFixed(1) : 'N/A'}</div>
            <div className="stat-label">Average Store Rating</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)', borderColor: 'rgba(16, 185, 129, 0.35)', color: '#34d399' }}>
            <MessageSquare size={26} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{data.raters ? data.raters.length : 0}</div>
            <div className="stat-label">Total Customer Reviews</div>
          </div>
        </div>
      </div>

      <h3>Recent Customer Reviews & Ratings</h3>

      <div className="table-container">
        {data.raters.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Star size={32} />
            </div>
            <div className="empty-title">No customer reviews yet</div>
            <div className="empty-desc">
              Your store hasn't received customer ratings yet. Once shoppers rate your store, feedback will appear here instantly.
            </div>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Submitted Rating</th>
              </tr>
            </thead>
            <tbody>
              {data.raters.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="user-avatar" style={{ background: 'linear-gradient(135deg, #6366f1, #38bdf8)', width: 30, height: 30, fontSize: '0.8rem' }}>
                        {r.name ? r.name.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <strong style={{ fontSize: '0.95rem' }}>{r.name}</strong>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-dim)' }}>{r.email}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <StarRating value={r.rating} readOnly showLabel={false} size={16} />
                      <span style={{ fontWeight: '700', color: 'var(--gold)', fontSize: '0.9rem' }}>
                        {r.rating} / 5
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
