const express = require('express');
const multer = require('multer');
const postController = require('../controllers/postController');
const { authenticateToken, authorizeRoles, requireSelfOrAdmin } = require('../middleware/auth');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Public routes (no authentication required)
router.get('/', postController.getPosts);
router.get('/:id', postController.getPostDetails);
router.get('/:id/engagement', postController.getPostEngagement);

// Protected routes (authentication required)
// Only advertisers or admins can create posts; advertiser_id must match caller unless admin
router.post('/', authenticateToken, authorizeRoles('advertiser', 'admin'), upload.single('media'), postController.createPost);
router.get('/advertiser/:advertiser_id', authenticateToken, requireSelfOrAdmin('advertiser_id'), postController.getPostsByAdvertiser);
router.post('/save', authenticateToken, postController.savePost);
router.get('/saved/:client_id', authenticateToken, postController.getSavedPosts);

module.exports = router;