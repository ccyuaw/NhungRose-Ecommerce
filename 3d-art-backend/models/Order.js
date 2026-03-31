const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
    userId: { type: DataTypes.INTEGER, allowNull: false }, // Đơn này của user nào
    fullName: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: false },
    note: { type: DataTypes.TEXT, allowNull: true },
    items: { type: DataTypes.JSON, allowNull: false }, // Lưu toàn bộ mảng giỏ hàng vào đây
    totalAmount: { type: DataTypes.INTEGER, allowNull: false },
    paymentMethod: { type: DataTypes.STRING, allowNull: false },
    status: { 
        type: DataTypes.STRING, 
        defaultValue: 'Chờ xử lý' // Các trạng thái: Chờ xử lý -> Đang giao -> Hoàn thành -> Đã hủy
    }
});

module.exports = Order;