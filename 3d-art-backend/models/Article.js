const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Article = sequelize.define('Article', {
    title: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    slug: { 
        // Dùng để làm đường dẫn URL chuẩn SEO (VD: bai-viet-ve-tranh-3d)
        type: DataTypes.STRING, 
        allowNull: false,
        unique: true
    },
    thumbnail: { 
        // Ảnh thu nhỏ hiển thị ngoài danh sách
        type: DataTypes.STRING 
    },
    summary: {
        // Đoạn mô tả ngắn gọn
        type: DataTypes.TEXT
    },
    content: { 
        // Nội dung chi tiết của bài (Sẽ lưu dưới dạng mã HTML)
        type: DataTypes.TEXT('long'), 
        allowNull: false 
    },
    author: { 
        type: DataTypes.STRING,
        defaultValue: 'Admin'
    },
    isPublished: { 
        // Trạng thái: Đã xuất bản hay Bản nháp
        type: DataTypes.BOOLEAN, 
        defaultValue: true 
    }
});

module.exports = Article;