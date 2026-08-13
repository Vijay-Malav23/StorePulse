const express = require('express');
const router = express.Router();
const { signup, login, updatePassword } = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth');
const { nameRule, addressRule, emailRule, passwordRule, handleValidation } = require('../middleware/validators');

router.post('/signup', [nameRule, emailRule, addressRule, passwordRule, handleValidation], signup);
router.post('/login', login);
router.put('/update-password', verifyToken, updatePassword);

module.exports = router;
