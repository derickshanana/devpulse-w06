const mongoose = require('mongoose');
const Comment = require('../models/Comment');
const asyncHandler = require('../middleware/asyncHandler');

const getAllComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find();
  res.status(200).json(comments);
});

const getSingleComment = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid comment id');
    err.statusCode = 400;
    throw err;
  }
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    const err = new Error('Comment not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json(comment);
});

const createComment = asyncHandler(async (req, res) => {
  const { postId, authorId, content } = req.body;
  const newComment = await Comment.create({ postId, authorId, content });
  res.status(201).json({ id: newComment._id });
});

const updateComment = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid comment id');
    err.statusCode = 400;
    throw err;
  }
  const { postId, authorId, content } = req.body;
  const updated = await Comment.findByIdAndUpdate(
    req.params.id,
    { postId, authorId, content },
    { new: true, runValidators: true }
  );
  if (!updated) {
    const err = new Error('Comment not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(204).send();
});

const deleteComment = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid comment id');
    err.statusCode = 400;
    throw err;
  }
  const deleted = await Comment.findByIdAndDelete(req.params.id);
  if (!deleted) {
    const err = new Error('Comment not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ message: 'Comment deleted successfully' });
});

module.exports = { getAllComments, getSingleComment, createComment, updateComment, deleteComment };
