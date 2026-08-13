import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { UserPlus, Filter, ShieldCheck, Store, ShoppingBag, ArrowUpDown, ArrowUp, ArrowDown, AlertCircle, X, Eye } from 'lucide-react';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sort, setSort] = useState({ sortBy: 'name', order: 'asc' });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'NORMAL' });
  const [error, setError] = useState('');

  async function loadUsers() {
    const res = await api.get('/admin/users', { params: { ...filters, ...sort } });
    setUsers(res.data);
  }

  useEffect(() => { loadUsers(); }, [sort]); // eslint-disable-line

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
      await api.post('/admin/users', form);
      setShowForm(false);
      setForm({ name: '', email: '', password: '', address: '', role: 'NORMAL' });
      loadUsers();
    } catch (err) {
      const msg = err.response?.data?.errors
        ? err.response.data.errors.map((x) => x.msg).join(', ')
        : err.response?.data?.message || 'Failed to create user';
      setError(msg);
    }
  }

  const renderRoleBadge = (role) => {
    if (role === 'ADMIN') {
      return (
        <span className="badge-pill badge-admin">
          <ShieldCheck size={12} /> Admin
        </span>
      );
    }
    if (role === 'STORE_OWNER') {
      return (
        <span className="badge-pill badge-owner">
          <Store size={12} /> Store Owner
        </span>
      );
    }
    return (
      <span className="badge-pill badge-normal">
        <ShoppingBag size={12} /> Shopper
      </span>
    );
  };

  const renderSortIcon = (field) => {
    if (sort.sortBy !== field) return <ArrowUpDown size={13} style={{ opacity: 0.5, marginLeft: 4 }} />;
    return sort.order === 'asc' ? <ArrowUp size={13} style={{ color: 'var(--accent-2)', marginLeft: 4 }} /> : <ArrowDown size={13} style={{ color: 'var(--accent-2)', marginLeft: 4 }} />;
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>User Management</h2>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? <><X size={16} /> Cancel</> : <><UserPlus size={16} /> Add User</>}
        </button>
      </div>

      {showForm && (
        <form className="inline-form" onSubmit={handleCreate}>
          {error && (
            <div className="error-banner" style={{ width: '100%' }}>
              <AlertCircle size={16} /> {error}
            </div>
          )}
          <input placeholder="Name (20-60 chars)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="Email address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="NORMAL">Normal User</option>
            <option value="ADMIN">Admin</option>
            <option value="STORE_OWNER">Store Owner</option>
          </select>
          <button type="submit">Create User</button>
        </form>
      )}

      <div className="filter-bar">
        <input placeholder="Filter by name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input placeholder="Filter by email" value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
        <input placeholder="Filter by address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
        <select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
          <option value="">All Roles</option>
          <option value="ADMIN">Admin</option>
          <option value="NORMAL">Normal</option>
          <option value="STORE_OWNER">Store Owner</option>
        </select>
        <button onClick={loadUsers}>
          <Filter size={16} /> Apply Filters
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => toggleSort('name')}>Name {renderSortIcon('name')}</th>
              <th onClick={() => toggleSort('email')}>Email {renderSortIcon('email')}</th>
              <th onClick={() => toggleSort('address')}>Address {renderSortIcon('address')}</th>
              <th onClick={() => toggleSort('role')}>Role {renderSortIcon('role')}</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>
                  <strong style={{ fontSize: '0.95rem' }}>{u.name}</strong>
                </td>
                <td style={{ color: 'var(--text-dim)' }}>{u.email}</td>
                <td style={{ color: 'var(--text-dim)' }}>{u.address}</td>
                <td>{renderRoleBadge(u.role)}</td>
                <td>
                  <Link to={`/admin/users/${u.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Eye size={15} /> Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
