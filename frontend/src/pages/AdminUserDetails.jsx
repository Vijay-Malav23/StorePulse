import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { ArrowLeft, User, Mail, MapPin, ShieldCheck, Store, ShoppingBag, Star } from 'lucide-react';

export default function AdminUserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get(`/admin/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <div className="page">Loading user profile...</div>;

  const renderRoleBadge = (role) => {
    if (role === 'ADMIN') {
      return (
        <span className="badge-pill badge-admin">
          <ShieldCheck size={13} /> Admin
        </span>
      );
    }
    if (role === 'STORE_OWNER') {
      return (
        <span className="badge-pill badge-owner">
          <Store size={13} /> Store Owner
        </span>
      );
    }
    return (
      <span className="badge-pill badge-normal">
        <ShoppingBag size={13} /> Shopper
      </span>
    );
  };

  return (
    <div className="page">
      <Link to="/admin/users" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent-2)', textDecoration: 'none', fontWeight: 700, marginBottom: 20 }}>
        <ArrowLeft size={18} /> Back to User Directory
      </Link>

      <div className="details-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
          <div className="user-avatar" style={{ background: 'linear-gradient(135deg, #6366f1, #38bdf8)', width: 52, height: 52, fontSize: '1.4rem' }}>
            <User size={26} />
          </div>
          <div>
            <h2 style={{ margin: 0 }}>{user.name}</h2>
            <div style={{ marginTop: 4 }}>{renderRoleBadge(user.role)}</div>
          </div>
        </div>

        <p><Mail size={16} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--text-dim)' }} /><strong>Email:</strong> {user.email}</p>
        <p><MapPin size={16} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--text-dim)' }} /><strong>Address:</strong> {user.address}</p>
        {user.role === 'STORE_OWNER' && (
          <p>
            <Star size={16} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--gold)' }} />
            <strong>Store Average Rating:</strong> {user.rating > 0 ? `${Number(user.rating).toFixed(1)} / 5` : 'No ratings yet'}
          </p>
        )}
      </div>
    </div>
  );
}
