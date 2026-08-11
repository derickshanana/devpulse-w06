const { body, validationResult } = require('express-validator');

const commentValidationRules = [
  body('postId')
    .trim()
    .notEmpty()
    .withMessage('postId is required')
    .isMongoId()
    .withMessage('postId must be a valid MongoDB ObjectId'),
  body('authorId')
    .trim()
    .notEmpty()
    .withMessage('authorId is required')
    .isMongoId()
    .withMessage('authorId must be a valid MongoDB ObjectId'),
  body('content').trim().notEmpty().withMessage('content is required')
];

const validateComment = (req, res, next) => {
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

module.exports = { commentValidationRules, validateComment };
