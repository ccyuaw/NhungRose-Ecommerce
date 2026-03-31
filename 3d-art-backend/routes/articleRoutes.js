const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
// Giả sử bạn đã có middleware authMiddleware để check admin
// const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', articleController.getAllArticles);
router.post('/', articleController.createArticle);
router.delete('/:id', articleController.deleteArticle);
router.get('/:slug', articleController.getArticleBySlug);
router.put('/:id', articleController.updateArticle);

module.exports = router;