const express = require('express');
const router = express.Router();
const admin = require('../controllers/adminController');
const { verifyToken, requireRole } = require('../middleware/auth');
const { nameRule, addressRule, emailRule, passwordRule, handleValidation } = require('../middleware/validators');

// Every route below requires a valid token AND the ADMIN role
router.use(verifyToken, requireRole('ADMIN'));

router.get('/dashboard', admin.getDashboard);
router.post('/users', [nameRule, emailRule, addressRule, passwordRule, handleValidation], admin.createUser);
router.post('/stores', [handleValidation], admin.createStore);
router.get('/stores', admin.listStores);
router.get('/users', admin.listUsers);
router.get('/users/:id', admin.getUserDetails);

module.exports = router;
