import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Users, Store, Star, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => setStats(res.data));
  }, []);

  if (!stats) return <div className="page">Loading platform statistics...</div>;

  return (
    <div className="page">
      <div className="welcome-banner">
        <h2>
          <ShieldCheck size={26} style={{ color: 'var(--accent)' }} />
          {getTimeGreeting()}, {user?.name?.split(' ')[0] || 'Admin'}!
        </h2>
        <p>Real-time system overview of platform members, active merchant stores, and total submitted customer reviews.</p>
      </div>

      <div className="page-header">
        <h2>System Overview</h2>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(99, 102, 241, 0.15)', borderColor: 'rgba(99, 102, 241, 0.35)', color: '#818cf8' }}>
            <Users size={26} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Registered Users</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(56, 189, 248, 0.15)', borderColor: 'rgba(56, 189, 248, 0.35)', color: '#38bdf8' }}>
            <Store size={26} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.totalStores}</div>
            <div className="stat-label">Active Stores</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)', borderColor: 'rgba(245, 158, 11, 0.35)', color: '#fbbf24' }}>
            <Star size={26} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.totalRatings}</div>
            <div className="stat-label">Submitted Ratings</div>
          </div>
        </div>
      </div>

      <h3>Quick Management Actions</h3>
      <div className="quick-actions">
        <Link to="/admin/users" className="action-card">
          <div className="action-card-content">
            <div className="action-icon">
              <Users size={22} />
            </div>
            <div>
              <div className="action-title">User Management</div>
              <div className="action-desc">Add new users, assign administrative roles, or review shoppers and store owners.</div>
            </div>
          </div>
          <ArrowRight size={20} className="action-arrow" />
        </Link>

        <Link to="/admin/stores" className="action-card">
          <div className="action-card-content">
            <div className="action-icon">
              <Store size={22} />
            </div>
            <div>
              <div className="action-title">Store Directory</div>
              <div className="action-desc">Add stores, link registered owners by email, and monitor community reviews.</div>
            </div>
          </div>
          <ArrowRight size={20} className="action-arrow" />
        </Link>
      </div>
    </div>
  );
}
