const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const { getCurrentUser, updateEmail, getAllUsers } = require('../controllers/user.controller');

const router = express.Router();

router.get('/me', protect, getCurrentUser);
router.put('/me', protect, updateEmail);           // Обновление своего email
router.get('/', protect, adminOnly, getAllUsers);  // Только админ

module.exports = router;
