const express = require('express');
const router = express.Router();
const user = require('../controllers/userController');
const { verifyToken, requireRole } = require('../middleware/auth');
const { ratingRule, handleValidation } = require('../middleware/validators');

router.use(verifyToken, requireRole('NORMAL'));

router.get('/stores', user.listStoresForUser);
router.post('/stores/:storeId/rating', [ratingRule, handleValidation], user.submitOrUpdateRating);

module.exports = router;
