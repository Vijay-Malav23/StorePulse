import { useEffect, useState } from 'react';
import api from '../api/axios';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';
import { Search, X, Store, CheckCircle2, ArrowUpDown, ArrowUp, ArrowDown, Sparkles, MapPin, Star } from 'lucide-react';

export default function StoreList() {
  const { user } = useAuth();
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ sortBy: 'name', order: 'asc' });
  const [toast, setToast] = useState('');

  function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  async function loadStores() {
    const res = await api.get('/user/stores', { params: { search, ...sort } });
    setStores(res.data);
  }

  useEffect(() => { loadStores(); }, [sort]); // eslint-disable-line

  function toggleSort(field) {
    setSort((s) => ({
      sortBy: field,
      order: s.sortBy === field && s.order === 'asc' ? 'desc' : 'asc',
    }));
  }

  async function submitRating(storeId, rating) {
    try {
      await api.post(`/user/stores/${storeId}/rating`, { rating });
      showToast('Rating saved! Thank you for your feedback.');
      loadStores();
    } catch (err) {
      showToast('Could not save rating. Please try again.');
    }
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  }

  const renderSortIcon = (field) => {
    if (sort.sortBy !== field) return <ArrowUpDown size={13} style={{ opacity: 0.5, marginLeft: 4 }} />;
    return sort.order === 'asc' ? <ArrowUp size={13} style={{ color: 'var(--accent-2)', marginLeft: 4 }} /> : <ArrowDown size={13} style={{ color: 'var(--accent-2)', marginLeft: 4 }} />;
  };

  return (
    <div className="page">
      <div className="welcome-banner">
        <h2>
          <Sparkles size={24} style={{ color: 'var(--accent-2)' }} />
          {getTimeGreeting()}, {user?.name?.split(' ')[0] || 'Shopper'}!
        </h2>
        <p>Explore top-rated stores around you, view authentic community ratings, and submit your experience.</p>
      </div>

      <div className="page-header">
        <h2>Explore Directory</h2>
      </div>

      <div className="filter-bar">
        <div className="filter-input-wrapper">
          <Search size={18} className="filter-input-icon" />
          <input
            placeholder="Search by store name or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && loadStores()}
          />
        </div>
        <button onClick={loadStores}>
          <Search size={16} /> Search
        </button>
        {search && (
          <button className="btn-clear" onClick={() => { setSearch(''); loadStores(); }}>
            <X size={16} /> Clear
          </button>
        )}
      </div>

      <div className="table-container">
        {stores.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Store size={32} />
            </div>
            <div className="empty-title">No stores found</div>
            <div className="empty-desc">
              We couldn't find any stores matching "{search}". Try searching for another name or location!
            </div>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th onClick={() => toggleSort('name')}>
                  Store Name {renderSortIcon('name')}
                </th>
                <th onClick={() => toggleSort('address')}>
                  Address {renderSortIcon('address')}
                </th>
                <th onClick={() => toggleSort('rating')}>
                  Community Rating {renderSortIcon('rating')}
                </th>
                <th>Your Rating</th>
                <th>Rate Store</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="user-avatar" style={{ background: 'linear-gradient(135deg, #6366f1, #38bdf8)', width: 30, height: 30, fontSize: '0.78rem' }}>
                        <Store size={14} />
                      </div>
                      <strong style={{ fontSize: '0.95rem' }}>{s.name}</strong>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-dim)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={14} style={{ opacity: 0.6 }} /> {s.address}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <StarRating value={Math.round(s.rating)} readOnly showLabel={false} size={16} />
                      <span style={{ fontWeight: '700', color: 'var(--gold)', fontSize: '0.9rem' }}>
                        {s.rating > 0 ? Number(s.rating).toFixed(1) : 'New'}
                      </span>
                    </div>
                  </td>
                  <td>
                    {s.userRating ? (
                      <span style={{ fontWeight: 700, color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Star size={14} fill="currentColor" /> {s.userRating} / 5
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Not rated yet</span>
                    )}
                  </td>
                  <td>
                    <StarRating value={s.userRating || 0} onRate={(n) => submitRating(s.id, n)} size={18} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {toast && (
        <div className="toast-notification">
          <CheckCircle2 size={20} style={{ color: 'var(--success)' }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
