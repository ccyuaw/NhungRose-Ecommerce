const Voucher = require('../models/Voucher');

// 1. (KHÁCH HÀNG) Khách nhập mã để áp dụng
const applyVoucher = async (req, res) => {
    try {
        const { code, cartTotal } = req.body;
        const codeUpper = code.toUpperCase().trim();

        // TÌM MÃ TRONG DATABASE THAY VÌ HARDCODE
        const voucher = await Voucher.findOne({ where: { code: codeUpper } });

        if (!voucher) {
            return res.status(404).json({ message: 'Mã giảm giá không tồn tại!' });
        }
        if (!voucher.isActive) {
            return res.status(400).json({ message: 'Mã giảm giá này đã bị vô hiệu hóa!' });
        }
        if (cartTotal < voucher.minOrder) {
            return res.status(400).json({ message: `Mã này chỉ áp dụng cho đơn từ ${new Intl.NumberFormat('vi-VN').format(voucher.minOrder)}đ!` });
        }

        let discountAmount = 0;
        if (voucher.type === 'percent') {
            discountAmount = (cartTotal * voucher.value) / 100;
        } else if (voucher.type === 'amount') {
            discountAmount = voucher.value;
            if (discountAmount > cartTotal) discountAmount = cartTotal; 
        }

        res.json({ 
            message: 'Áp dụng mã thành công!', 
            discountAmount, 
            description: voucher.description,
            code: voucher.code
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server khi kiểm tra mã', error: error.message });
    }
};

// 2. (ADMIN) Lấy tất cả mã giảm giá
const getAllVouchers = async (req, res) => {
    try {
        const vouchers = await Voucher.findAll({ order: [['createdAt', 'DESC']] });
        res.json(vouchers);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi lấy danh sách voucher' });
    }
};

// 3. (ADMIN) Tạo mã mới
const createVoucher = async (req, res) => {
    try {
        const { code, type, value, minOrder, description } = req.body;
        const newVoucher = await Voucher.create({
            code: code.toUpperCase().trim(),
            type, value, minOrder, description
        });
        res.status(201).json({ message: 'Tạo mã thành công', voucher: newVoucher });
    } catch (error) {
        res.status(400).json({ message: 'Lỗi tạo mã (Có thể mã đã tồn tại)', error: error.message });
    }
};

// 4. (ADMIN) Bật/Tắt mã
const toggleVoucher = async (req, res) => {
    try {
        const voucher = await Voucher.findByPk(req.params.id);
        if (!voucher) return res.status(404).json({ message: 'Không tìm thấy mã' });
        
        voucher.isActive = !voucher.isActive;
        await voucher.save();
        res.json({ message: 'Cập nhật trạng thái thành công', voucher });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi cập nhật mã' });
    }
};
const getPublicVouchers = async (req, res) => {
    try {
        const vouchers = await Voucher.findAll({ 
            where: { isActive: true },
            order: [['createdAt', 'DESC']]
        });
        res.json(vouchers);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi lấy danh sách voucher' });
    }
};

module.exports = { applyVoucher, getAllVouchers, createVoucher, toggleVoucher,getPublicVouchers };