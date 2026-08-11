const { body, validationResult } = require('express-validator');

const userValidationRules = [
  body('username').trim().notEmpty().withMessage('username is required'),
  body('email').trim().notEmpty().withMessage('email is required').isEmail().withMessage('email must be valid'),
  body('displayName').trim().notEmpty().withMessage('displayName is required'),
  body('avatarUrl').optional({ checkFalsy: true }).isURL().withMessage('avatarUrl must be a valid URL'),
  body('bio').optional({ checkFalsy: true }).isString().withMessage('bio must be a string')
];

const validateUser = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      status: 400,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

module.exports = { userValidationRules, validateUser };
