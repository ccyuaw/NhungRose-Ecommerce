const { Sequelize } = require('sequelize');
require('dotenv').config(); // Gọi thư viện để đọc file .env

// Khởi tạo kết nối (Giống hệt cấu hình DB trong Laravel)
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false, // Tắt log các câu lệnh SQL trên Terminal cho đỡ rối mắt
    }
);

// Hàm kiểm tra kết nối
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Đã kết nối thành công với MySQL (3d_art_db)!');
    } catch (error) {
        console.error('❌ Kết nối Database thất bại:', error);
    }
};

testConnection();

// Xuất cái biến sequelize này ra để lát nữa các file khác (Model) lấy dùng
module.exports = sequelize;