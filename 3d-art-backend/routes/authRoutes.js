const express = require('express');
const router = express.Router();
const { register, login, getAllUsers, updateProfile } = require('../controllers/authController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/users', verifyToken, isAdmin, getAllUsers);
router.put('/profile', verifyToken, updateProfile);

module.exports = router;