const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs'); // Thư viện mã hóa mật khẩu

// 1. API ĐĂNG KÝ (Bảo mật 100%)
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Kiểm tra email đã tồn tại chưa
        const userExists = await User.findOne({ where: { email } });
        if (userExists) {
            return res.status(400).json({ message: 'Email này đã được sử dụng!' });
        }

        // Mã hóa mật khẩu (Hashed Password)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Tạo User mới với mật khẩu đã mã hóa
        // Lưu ý: User đầu tiên cần set thủ công role 'admin' trong Database sau khi tạo
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            message: 'Đăng ký tài khoản thành công!',
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi đăng ký', error: error.message });
    }
};

// 2. API ĐĂNG NHẬP (Cập nhật để kiểm tra mật khẩu đã mã hóa)
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Tìm User theo email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: 'Email hoặc mật khẩu không đúng!' });
        }

        // Kiểm tra mật khẩu (So sánh mật khẩu nhập vào với mật khẩu đã mã hóa trong DB)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Email hoặc mật khẩu không đúng!' });
        }

        // Tạo vé thông hành (JWT Token) - Chứa id và quyền role
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' } // Token hết hạn sau 1 ngày
        );

        res.json({
            message: 'Đăng nhập thành công!',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi đăng nhập', error: error.message });
    }
};
const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] }, // BẢO MẬT: Xóa cột password trước khi gửi
            order: [['createdAt', 'DESC']]
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi lấy danh sách người dùng', error: error.message });
    }
};
const updateProfile = async (req, res) => {
    try {
        const userId = req.userId; // Lấy ID từ token (middleware)
        const { name, currentPassword, newPassword } = req.body;
        
        const user = await User.findByPk(userId);
        if (!user) return res.status(404).json({ message: 'Không tìm thấy người dùng' });

        // 1. Cập nhật tên nếu có truyền lên
        if (name) user.name = name;

        // 2. Cập nhật mật khẩu nếu có truyền lên
        if (newPassword) {
            if (!currentPassword) {
                return res.status(400).json({ message: 'Vui lòng nhập mật khẩu hiện tại để xác thực!' });
            }
            // Kiểm tra mật khẩu cũ có khớp không
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: 'Mật khẩu hiện tại không chính xác!' });
            }
            // Mã hóa mật khẩu mới
            user.password = await bcrypt.hash(newPassword, 10);
        }

        await user.save();

        // Trả về thông tin user mới (tuyệt đối không trả về password)
        res.json({
            message: 'Cập nhật thông tin thành công!',
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        });

    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi cập nhật thông tin', error: error.message });
    }
};

module.exports = { register, login, getAllUsers, updateProfile };