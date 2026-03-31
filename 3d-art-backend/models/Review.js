const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js'); 

const Review = sequelize.define('Review', {
    rating: { 
        type: DataTypes.INTEGER, 
        allowNull: false,
        validate: { min: 1, max: 5 } // Ép kiểu từ 1 đến 5 sao
    },
    comment: { 
        type: DataTypes.TEXT, 
        allowNull: true 
    },
    userName: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    userId: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    },
    artworkId: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    }
});

module.exports = Review;