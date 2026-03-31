const Article = require('../models/Article');

// Lấy tất cả bài viết (Cho Admin)
exports.getAllArticles = async (req, res) => {
    try {
        const articles = await Article.findAll({ order: [['createdAt', 'DESC']] });
        res.json(articles);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi lấy bài viết' });
    }
};

// Tạo bài viết mới
exports.createArticle = async (req, res) => {
    try {
        const { title, summary, content, thumbnail, slug } = req.body;
        const newArticle = await Article.create({ title, summary, content, thumbnail, slug });
        res.status(201).json(newArticle);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi tạo bài viết' });
    }
};

// Xóa bài viết
exports.deleteArticle = async (req, res) => {
    try {
        await Article.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Đã xóa bài viết' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi xóa bài viết' });
    }
};
exports.getArticleBySlug = async (req, res) => {
    try {
        const article = await Article.findOne({ where: { slug: req.params.slug } });
        if (!article) return res.status(404).json({ message: 'Không tìm thấy bài viết' });
        res.json(article);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server' });
    }
};
exports.updateArticle = async (req, res) => {
    try {
        const { title, summary, content, thumbnail, slug } = req.body;
        
        // Tìm và cập nhật bài viết theo ID
        const updated = await Article.update(
            { title, summary, content, thumbnail, slug },
            { where: { id: req.params.id } }
        );

        if (updated[0] === 0) {
            return res.status(404).json({ message: 'Không tìm thấy bài viết để sửa' });
        }

        res.json({ message: 'Cập nhật bài viết thành công' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi cập nhật bài viết' });
    }
};