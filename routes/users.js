const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users');
const { userValidationRules, validateUser } = require('../validators/userValidator');
const { isAuthenticated } = require('../middleware/authenticate');

router.get('/', usersController.getAllUsers);
router.get('/:id', usersController.getSingleUser);
router.post('/', isAuthenticated, userValidationRules, validateUser, usersController.createUser);
router.put('/:id', isAuthenticated, userValidationRules, validateUser, usersController.updateUser);
router.delete('/:id', isAuthenticated, usersController.deleteUser);

module.exports = router;
