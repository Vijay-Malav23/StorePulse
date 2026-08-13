const pool = require('../config/db');

// GET /stores?search=&sortBy=&order=
async function listStoresForUser(req, res) {
  const { search = '', sortBy = 'name', order = 'asc' } = req.query;
  const sortField = ['name', 'address', 'rating'].includes(sortBy) ? sortBy : 'name';
  const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
  const userId = req.user.id;

  try {
    const query = `
      SELECT s.id, s.name, s.address,
             COALESCE(ROUND(AVG(r.rating), 2), 0) AS rating,
             ur.rating AS userRating
      FROM stores s
      LEFT JOIN ratings r ON r.store_id = s.id
      LEFT JOIN ratings ur ON ur.store_id = s.id AND ur.user_id = ?
      WHERE s.name LIKE ? OR s.address LIKE ?
      GROUP BY s.id, ur.rating
      ORDER BY ${sortField} ${sortOrder}
    `;
    const [rows] = await pool.query(query, [userId, `%${search}%`, `%${search}%`]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error listing stores' });
  }
}

// POST /stores/:storeId/rating - submit a new rating OR update an existing one
async function submitOrUpdateRating(req, res) {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id;

  try {
    const [storeRows] = await pool.query('SELECT id FROM stores WHERE id = ?', [storeId]);
    if (storeRows.length === 0) {
      return res.status(404).json({ message: 'Store not found' });
    }

    await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE rating = VALUES(rating), updated_at = CURRENT_TIMESTAMP`,
      [userId, storeId, rating]
    );
    res.json({ message: 'Rating saved', rating: { user_id: userId, store_id: storeId, rating } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error saving rating' });
  }
}

module.exports = { listStoresForUser, submitOrUpdateRating };

