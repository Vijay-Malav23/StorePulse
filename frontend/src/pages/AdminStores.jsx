import { useEffect, useState } from 'react';
import api from '../api/axios';
import StarRating from '../components/StarRating';
import { Store, Plus, Filter, MapPin, ArrowUpDown, ArrowUp, ArrowDown, AlertCircle, X } from 'lucide-react';

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sort, setSort] = useState({ sortBy: 'name', order: 'asc' });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '', ownerEmail: '' });
  const [error, setError] = useState('');

  async function loadStores() {
    const res = await api.get('/admin/stores', { params: { ...filters, ...sort } });
    setStores(res.data);
  }

  useEffect(() => { loadStores(); }, [sort]); // eslint-disable-line

  function toggleSort(field) {
    setSort((s) => ({
      sortBy: field,
      order: s.sortBy === field && s.order === 'asc' ? 'desc' : 'asc',
    }));
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError('');
    try {
      await api.post('/admin/stores', form);
      setShowForm(false);
      setForm({ name: '', email: '', address: '', ownerEmail: '' });
      loadStores();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create store');
    }
  }

  const renderSortIcon = (field) => {
    if (sort.sortBy !== field) return <ArrowUpDown size={13} style={{ opacity: 0.5, marginLeft: 4 }} />;
    return sort.order === 'asc' ? <ArrowUp size={13} style={{ color: 'var(--accent-2)', marginLeft: 4 }} /> : <ArrowDown size={13} style={{ color: 'var(--accent-2)', marginLeft: 4 }} />;
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Store Directory</h2>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? <><X size={16} /> Cancel</> : <><Plus size={16} /> Add Store</>}
        </button>
      </div>

      {showForm && (
        <form className="inline-form" onSubmit={handleCreate}>
          {error && (
            <div className="error-banner" style={{ width: '100%' }}>
              <AlertCircle size={16} /> {error}
            </div>
          )}
          <input placeholder="Store Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="Store Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
          <input placeholder="Owner Email (Store Owner)" value={form.ownerEmail} onChange={(e) => setForm({ ...form, ownerEmail: e.target.value })} />
          <button type="submit">Create Store</button>
        </form>
      )}

      <div className="filter-bar">
        <input placeholder="Filter by name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input placeholder="Filter by email" value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
        <input placeholder="Filter by address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
        <button onClick={loadStores}>
          <Filter size={16} /> Apply Filters
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => toggleSort('name')}>Store Name {renderSortIcon('name')}</th>
              <th onClick={() => toggleSort('email')}>Email {renderSortIcon('email')}</th>
              <th onClick={() => toggleSort('address')}>Address {renderSortIcon('address')}</th>
              <th onClick={() => toggleSort('rating')}>Rating {renderSortIcon('rating')}</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="user-avatar" style={{ background: 'linear-gradient(135deg, #38bdf8, #6366f1)', width: 30, height: 30, fontSize: '0.78rem' }}>
                      <Store size={14} />
                    </div>
                    <strong style={{ fontSize: '0.95rem' }}>{s.name}</strong>
                  </div>
                </td>
                <td style={{ color: 'var(--text-dim)' }}>{s.email || 'N/A'}</td>
                <td style={{ color: 'var(--text-dim)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <MapPin size={14} style={{ opacity: 0.6 }} /> {s.address}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <StarRating value={Math.round(s.rating || 0)} readOnly showLabel={false} size={16} />
                    <span style={{ fontWeight: '700', color: 'var(--gold)', fontSize: '0.9rem' }}>
                      {s.rating > 0 ? Number(s.rating).toFixed(1) : 'New'}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
