const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Artwork = sequelize.define('Artwork', {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2), // Giá tiền (hỗ trợ số thập phân)
        allowNull: false,
    },
    image_url: {
        type: DataTypes.STRING, // Link ảnh 3D
        allowNull: true,
    },
    category: {
        type: DataTypes.STRING,
        defaultValue: 'Khác'
    }
}, {
    timestamps: true
});

module.exports = Artwork;