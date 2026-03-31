const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Voucher = sequelize.define('Voucher', {
    code: { 
        type: DataTypes.STRING, 
        allowNull: false, 
        unique: true // Mã không được trùng nhau
    },
    type: { 
        type: DataTypes.ENUM('percent', 'amount'), // Chỉ nhận 2 loại: Giảm % hoặc Giảm thẳng tiền
        allowNull: false 
    },
    value: { 
        type: DataTypes.INTEGER, 
        allowNull: false // Mức giảm (VD: 10 hoặc 50000)
    },
    minOrder: { 
        type: DataTypes.INTEGER, 
        defaultValue: 0 // Đơn tối thiểu để áp dụng
    },
    description: { 
        type: DataTypes.STRING // Mô tả (VD: Giảm 10% cho đơn từ 1tr)
    },
    isActive: { 
        type: DataTypes.BOOLEAN, 
        defaultValue: true // Trạng thái: Bật/Tắt mã
    }
});

module.exports = Voucher;