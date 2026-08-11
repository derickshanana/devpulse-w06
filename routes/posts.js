const express = require('express');
const router = express.Router();
const postsController = require('../controllers/posts');
const { postValidationRules, validatePost } = require('../validators/postValidator');
const { isAuthenticated } = require('../middleware/authenticate');

router.get('/', postsController.getAllPosts);
router.get('/:id', postsController.getSinglePost);
router.post('/', isAuthenticated, postValidationRules, validatePost, postsController.createPost);
router.put('/:id', isAuthenticated, postValidationRules, validatePost, postsController.updatePost);
router.delete('/:id', isAuthenticated, postsController.deletePost);

module.exports = router;
