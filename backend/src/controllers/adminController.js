const bcrypt = require('bcryptjs');
const pool = require('../config/db');

// Whitelisted sortable columns to prevent SQL injection via ORDER BY
const SORTABLE_USER_FIELDS = ['name', 'email', 'address', 'role'];
const SORTABLE_STORE_FIELDS = ['name', 'email', 'address', 'rating'];

// GET /admin/dashboard - headline counters
async function getDashboard(req, res) {
  try {
    const [[usersRows], [storesRows], [ratingsRows]] = await Promise.all([
      pool.query('SELECT COUNT(*) AS count FROM users'),
      pool.query('SELECT COUNT(*) AS count FROM stores'),
      pool.query('SELECT COUNT(*) AS count FROM ratings'),
    ]);
    res.json({
      totalUsers: parseInt(usersRows[0].count, 10),
      totalStores: parseInt(storesRows[0].count, 10),
      totalRatings: parseInt(ratingsRows[0].count, 10),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching dashboard' });
  }
}

// POST /admin/users - admin creates a user
async function createUser(req, res) {
  const { name, email, password, address, role } = req.body;
  const allowedRoles = ['ADMIN', 'NORMAL', 'STORE_OWNER'];
  if (!allowedRoles.includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }
  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, hashed, address, role]
    );
    res.status(201).json({
      message: 'User created',
      user: { id: result.insertId, name, email, address, role },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating user' });
  }
}

// POST /admin/stores - create a store
async function createStore(req, res) {
  const { name, email, address, ownerEmail } = req.body;
  try {
    let ownerId = null;
    if (ownerEmail) {
      const [ownerRows] = await pool.query(
        "SELECT id FROM users WHERE email = ? AND role = 'STORE_OWNER'",
        [ownerEmail]
      );
      if (ownerRows.length === 0) {
        return res.status(400).json({ message: 'No Store Owner account found with that email. Create the Store Owner user first.' });
      }
      ownerId = ownerRows[0].id;
    }
    const [result] = await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES (?, ?, ?, ?)`,
      [name, email, address, ownerId]
    );
    res.status(201).json({
      message: 'Store created',
      store: { id: result.insertId, name, email, address, owner_id: ownerId },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating store' });
  }
}

// GET /admin/stores?name=&email=&address=&sortBy=&order=
async function listStores(req, res) {
  const { name = '', email = '', address = '', sortBy = 'name', order = 'asc' } = req.query;
  const sortField = SORTABLE_STORE_FIELDS.includes(sortBy) ? sortBy : 'name';
  const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

  try {
    const query = `
      SELECT s.id, s.name, s.email, s.address,
             COALESCE(ROUND(AVG(r.rating), 2), 0) AS rating
      FROM stores s
      LEFT JOIN ratings r ON r.store_id = s.id
      WHERE s.name LIKE ? AND s.email LIKE ? AND s.address LIKE ?
      GROUP BY s.id
      ORDER BY ${sortField} ${sortOrder}
    `;
    const [rows] = await pool.query(query, [`%${name}%`, `%${email}%`, `%${address}%`]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error listing stores' });
  }
}

// GET /admin/users?name=&email=&address=&role=&sortBy=&order=
async function listUsers(req, res) {
  const { name = '', email = '', address = '', role = '', sortBy = 'name', order = 'asc' } = req.query;
  const sortField = SORTABLE_USER_FIELDS.includes(sortBy) ? sortBy : 'name';
  const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

  try {
    const query = `
      SELECT id, name, email, address, role
      FROM users
      WHERE name LIKE ? AND email LIKE ? AND address LIKE ?
        AND (? = '' OR role = ?)
      ORDER BY ${sortField} ${sortOrder}
    `;
    const [rows] = await pool.query(query, [`%${name}%`, `%${email}%`, `%${address}%`, role, role]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error listing users' });
  }
}

// GET /admin/users/:id
async function getUserDetails(req, res) {
  const { id } = req.params;
  try {
    const [userRows] = await pool.query(
      'SELECT id, name, email, address, role FROM users WHERE id = ?',
      [id]
    );
    if (userRows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    const user = userRows[0];

    if (user.role === 'STORE_OWNER') {
      const [ratingRows] = await pool.query(
        `SELECT COALESCE(ROUND(AVG(r.rating), 2), 0) AS rating
         FROM stores s LEFT JOIN ratings r ON r.store_id = s.id
         WHERE s.owner_id = ?`,
        [id]
      );
      user.rating = ratingRows[0].rating;
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching user details' });
  }
}

module.exports = { getDashboard, createUser, createStore, listStores, listUsers, getUserDetails };

