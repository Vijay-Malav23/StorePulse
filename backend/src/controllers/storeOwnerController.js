const pool = require('../config/db');

// GET /store-owner/dashboard
async function getDashboard(req, res) {
  const ownerId = req.user.id;
  try {
    const [storeRows] = await pool.query('SELECT id, name FROM stores WHERE owner_id = ?', [ownerId]);
    if (storeRows.length === 0) {
      return res.json({ store: null, averageRating: 0, raters: [] });
    }
    const store = storeRows[0];

    const [ratersRows] = await pool.query(
      `SELECT u.id, u.name, u.email, r.rating
       FROM ratings r JOIN users u ON u.id = r.user_id
       WHERE r.store_id = ?
       ORDER BY r.updated_at DESC`,
      [store.id]
    );

    const [avgRows] = await pool.query(
      'SELECT COALESCE(ROUND(AVG(rating), 2), 0) AS avg FROM ratings WHERE store_id = ?',
      [store.id]
    );

    res.json({
      store,
      averageRating: avgRows[0].avg,
      raters: ratersRows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching store owner dashboard' });
  }
}

module.exports = { getDashboard };

