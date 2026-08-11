const { body, validationResult } = require('express-validator');

const postValidationRules = [
  body('title').trim().notEmpty().withMessage('title is required'),
  body('content').trim().notEmpty().withMessage('content is required'),
  body('authorId')
    .trim()
    .notEmpty()
    .withMessage('authorId is required')
    .isMongoId()
    .withMessage('authorId must be a valid MongoDB ObjectId'),
  body('categoryId')
    .trim()
    .notEmpty()
    .withMessage('categoryId is required')
    .isMongoId()
    .withMessage('categoryId must be a valid MongoDB ObjectId'),
  body('tags').optional().isArray().withMessage('tags must be an array of strings'),
  body('likesCount').optional().isInt({ min: 0 }).withMessage('likesCount must be a non-negative number')
];

const validatePost = (req, res, next) => {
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

module.exports = { postValidationRules, validatePost };
