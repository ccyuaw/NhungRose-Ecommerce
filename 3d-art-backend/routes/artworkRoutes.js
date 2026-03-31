const express = require('express');
const router = express.Router();

const { getAllArtworks, getArtworkById, createArtwork, updateArtwork, deleteArtwork,getArtworkReviews, addReview } = require('../controllers/artworkController'); 
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware'); 

router.get('/', getAllArtworks);
router.get('/:id', getArtworkById);
router.post('/', verifyToken, isAdmin, upload.single('image'), createArtwork);
router.put('/:id', verifyToken, isAdmin, upload.single('image'), updateArtwork);
router.delete('/:id', verifyToken, isAdmin, deleteArtwork);
router.get('/:id/reviews', getArtworkReviews); 
router.post('/:id/reviews', verifyToken, addReview);

module.exports = router;