const jwt = require('jsonwebtoken');

// 1. Kiểm tra xem người dùng có vé (Token) hợp lệ không
const verifyToken = (req, res, next) => {
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1]; // Tách chữ 'Bearer' ra lấy mã token

    if (!token) {
        return res.status(401).json({ message: 'Từ chối truy cập! Không tìm thấy Token.' });
    }

    try {
        // Giải mã token (Nhớ thay 'chuoi_bao_mat_cua_ban' bằng Secret Key thật của bạn trong file .env nếu có)
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        req.user = decoded; 
        req.userId = decoded.id; 
        
        next(); // Cho phép đi tiếp
    } catch (error) {
        return res.status(403).json({ message: 'Token không hợp lệ hoặc đã hết hạn!' });
    }
};

// 2. Kiểm tra xem người dùng có phải là Admin không
const isAdmin = (req, res, next) => {
    // Kiểm tra xem req.user có tồn tại và role có phải admin không
    if (req.user && req.user.role === 'admin') {
        next(); // Là Admin -> Cho qua
    } else {
        return res.status(403).json({ message: 'Lỗi Phân Quyền: Chỉ Quản trị viên mới được xem trang này!' });
    }
};

module.exports = { verifyToken, isAdmin };