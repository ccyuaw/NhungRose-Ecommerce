const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Gọi file kết nối DB lúc nãy

// Định nghĩa cấu trúc bảng 'Users'
const User = sequelize.define('User', {
    name: {
        type: DataTypes.STRING,
        allowNull: false, // Bắt buộc nhập (giống required)
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // Không được trùng email
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM('user', 'admin'), // Phân quyền
        defaultValue: 'user', // Mặc định ai đăng ký cũng là user thường
    }
}, {
    timestamps: true // Tự động tạo 2 cột createdAt và updatedAt
});

module.exports = User;