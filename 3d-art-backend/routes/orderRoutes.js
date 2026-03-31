const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware'); // Bắt buộc phải đăng nhập

// Cả 2 route này đều yêu cầu khách phải đăng nhập (có Token)
//User
router.post('/', verifyToken, createOrder);
router.get('/my-orders', verifyToken, getMyOrders);

//Admin
router.get('/', verifyToken, isAdmin, getAllOrders); // Lấy tất cả đơn
router.put('/:id/status', verifyToken, isAdmin, updateOrderStatus); // Sửa trạng thái
module.exports = router;