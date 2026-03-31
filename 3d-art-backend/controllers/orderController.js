const Order = require('../models/Order');

// 1. Khách hàng Tạo đơn mới (Checkout)
const createOrder = async (req, res) => {
    try {
        const { fullName, phone, address, note, items, totalAmount, paymentMethod } = req.body;
        const userId = req.user.id; // Lấy ID khách hàng từ vé thông hành (Token)

        const newOrder = await Order.create({
            userId, fullName, phone, address, note, items, totalAmount, paymentMethod
        });

        res.status(201).json({ message: 'Đặt hàng thành công!', order: newOrder });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi tạo đơn hàng', error: error.message });
    }
};

// 2. Khách hàng Xem lịch sử đơn của MÌNH
const getMyOrders = async (req, res) => {
    try {
        const userId = req.user.id;
        // Tìm tất cả đơn của user này, sắp xếp từ mới nhất đến cũ nhất
        const orders = await Order.findAll({ 
            where: { userId }, 
            order: [['createdAt', 'DESC']] 
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi lấy danh sách đơn', error: error.message });
    }
};
// 3. (ADMIN) Lấy toàn bộ đơn hàng trên hệ thống
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({ order: [['createdAt', 'DESC']] });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi lấy danh sách đơn', error: error.message });
    }
};

// 4. (ADMIN) Cập nhật trạng thái đơn hàng (Duyệt đơn)
const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const order = await Order.findByPk(id);
        if (!order) return res.status(404).json({ message: 'Không tìm thấy đơn hàng!' });

        await order.update({ status });
        res.json({ message: 'Cập nhật trạng thái thành công!', order });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi cập nhật trạng thái', error: error.message });
    }
};


module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };