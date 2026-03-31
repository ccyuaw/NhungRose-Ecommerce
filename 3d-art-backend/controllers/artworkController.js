const Artwork = require('../models/Artwork');
const Review = require('../models/Review');
const Order = require('../models/Order');
// API: Lấy danh sách tất cả tranh (Ai cũng xem được)
const getAllArtworks = async (req, res) => {
    try {
        const artworks = await Artwork.findAll();
        res.json(artworks);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi lấy danh sách tranh', error: error.message });
    }
};
const getArtworkById = async (req, res) => {
    try {
        const { id } = req.params;
        const artwork = await Artwork.findByPk(id);
        
        if (!artwork) {
            return res.status(404).json({ message: 'Không tìm thấy tác phẩm này!' });
        }
        
        res.json(artwork);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi tải chi tiết tranh', error: error.message });
    }
};

// API: Thêm tranh mới (Chỉ Admin)
const createArtwork = async (req, res) => {
    try {
        const { title, description, price , category} = req.body;
        
        // Nếu có file được tải lên, tạo đường dẫn (URL local) cho nó. Nếu không, dùng link ảnh người dùng tự nhập (nếu có)
        let imageUrl = req.body.image_url; 
        if (req.file) {
            // Biến req.file.filename do multer tạo ra
            imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const newArtwork = await Artwork.create({
            title,
            description,
            price,
            image_url: imageUrl, // Lưu đường dẫn mới
            category: category || 'Khác'
        });

        res.status(201).json(newArtwork);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi thêm tranh', error: error.message });
    }
};
const updateArtwork = async (req, res) => {
    try {
        const { id } = req.params;
        
        const { title, description, price, category } = req.body; 

        const artwork = await Artwork.findByPk(id);
        if (!artwork) return res.status(404).json({ message: 'Không tìm thấy tác phẩm' });

        let imageUrl = artwork.image_url;
        if (req.file) {
            imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        // 2. CẬP NHẬT VÀO DATABASE
        await artwork.update({
            title: title || artwork.title,
            description: description || artwork.description,
            price: price || artwork.price,
            image_url: imageUrl,
            category: category || artwork.category 
        });

        res.json({ message: 'Cập nhật tác phẩm thành công', artwork });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi cập nhật tác phẩm', error: error.message });
    }
};
// API: Xóa tranh (Chỉ Admin)
const deleteArtwork = async (req, res) => {
    try {
        const { id } = req.params; // Lấy ID của bức tranh từ URL

        // Tìm bức tranh trong Database
        const artwork = await Artwork.findByPk(id);
        
        if (!artwork) {
            return res.status(404).json({ message: 'Không tìm thấy tác phẩm này!' });
        }

        // Thực hiện xóa
        await artwork.destroy();

        res.json({ message: 'Đã xóa tác phẩm thành công!' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi xóa tranh', error: error.message });
    }
};
const getArtworkReviews = async (req, res) => {
    try {
        const { id } = req.params;
        const reviews = await Review.findAll({
            where: { artworkId: id },
            order: [['createdAt', 'DESC']] // Mới nhất xếp lên đầu
        });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi tải bình luận', error: error.message });
    }
};

// Khách hàng gửi bình luận mới
const addReview = async (req, res) => {
    try {
        const { id } = req.params; // ID của bức tranh
        const { rating, comment, userName } = req.body;
        const userId = req.userId || (req.user && req.user.id);

        if (!userId) return res.status(401).json({ message: 'Bạn cần đăng nhập để bình luận!' });
        if (!rating || rating < 1 || rating > 5) return res.status(400).json({ message: 'Vui lòng chọn số sao từ 1 đến 5!' });

        // === BẮT ĐẦU BỘ LỌC "ĐÃ MUA HÀNG" ===
        const userOrders = await Order.findAll({ 
            where: { userId: userId, status: 'Hoàn thành' } 
        });

        let hasBought = false;

        for (let order of userOrders) {
            let items = [];
            try {
                items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
            } catch (e) { items = []; }

            if (items.some(item => item.id == id)) {
                hasBought = true;
                break; 
            }
        }

        if (!hasBought) {
            return res.status(403).json({ message: 'Bạn cần mua và nhận hàng thành công tác phẩm này mới có thể đánh giá!' });
        }
        // === KẾT THÚC BỘ LỌC ===

        // 🛡️ BỔ SUNG LỚP KHIÊN SỐ 2: KIỂM TRA ĐÃ ĐÁNH GIÁ CHƯA
        const existingReview = await Review.findOne({
            where: {
                userId: userId,
                artworkId: id
            }
        });

        if (existingReview) {
            return res.status(400).json({ message: 'Bạn đã đánh giá tác phẩm này rồi. Mỗi khách hàng chỉ được đánh giá 1 lần!' });
        }
        // 🛡️ KẾT THÚC KHIÊN SỐ 2

        // Nếu vượt qua được thì mới cho phép ghi vào Database
        const newReview = await Review.create({
            rating,
            comment,
            userName,
            userId,
            artworkId: id
        });

        res.status(201).json({ message: 'Cảm ơn bạn đã đánh giá!', review: newReview });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi khi gửi đánh giá', error: error.message });
    }
};


module.exports = { getAllArtworks, getArtworkById, createArtwork, updateArtwork, deleteArtwork,getArtworkReviews,addReview };