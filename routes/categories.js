const express = require('express');
const router = express.Router();
const categoriesController = require('../controllers/categories');
const { categoryValidationRules, validateCategory } = require('../validators/categoryValidator');
const { isAuthenticated } = require('../middleware/authenticate');

router.get('/', categoriesController.getAllCategories);
router.get('/:id', categoriesController.getSingleCategory);
router.post('/', isAuthenticated, categoryValidationRules, validateCategory, categoriesController.createCategory);
router.put('/:id', isAuthenticated, categoryValidationRules, validateCategory, categoriesController.updateCategory);
router.delete('/:id', isAuthenticated, categoriesController.deleteCategory);

module.exports = router;
