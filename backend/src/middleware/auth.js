const jwt = require('jsonwebtoken');
require('dotenv').config();

// Reads the JWT from the Authorization header, verifies it, and attaches
// the decoded user (id, role) to req.user for downstream handlers.
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = decoded; // { id, role }
    next();
  });
}

// Factory that returns a middleware restricting access to given roles.
// Usage: requireRole('ADMIN') or requireRole('ADMIN', 'STORE_OWNER')
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'You do not have permission to perform this action' });
    }
    next();
  };
}

module.exports = { verifyToken, requireRole };
