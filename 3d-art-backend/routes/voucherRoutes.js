const express = require('express');
const router = express.Router();
const { applyVoucher, getAllVouchers, createVoucher, toggleVoucher,getPublicVouchers } = require('../controllers/voucherController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

// Khách hàng gọi API này để check mã
router.post('/apply', applyVoucher);

// Admin gọi các API này để quản lý
router.get('/', verifyToken, isAdmin, getAllVouchers);
router.post('/', verifyToken, isAdmin, createVoucher);
router.patch('/:id/toggle', verifyToken, isAdmin, toggleVoucher);
router.get('/public', getPublicVouchers);

module.exports = router;