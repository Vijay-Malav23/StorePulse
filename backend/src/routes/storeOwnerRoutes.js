const express = require('express');
const router = express.Router();
const storeOwner = require('../controllers/storeOwnerController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.use(verifyToken, requireRole('STORE_OWNER'));

router.get('/dashboard', storeOwner.getDashboard);

module.exports = router;
