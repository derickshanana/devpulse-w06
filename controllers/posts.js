const mongoose = require('mongoose');
const Post = require('../models/Post');
const asyncHandler = require('../middleware/asyncHandler');

const getAllPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find();
  res.status(200).json(posts);
});

const getSinglePost = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid post id');
    err.statusCode = 400;
    throw err;
  }
  const post = await Post.findById(req.params.id);
  if (!post) {
    const err = new Error('Post not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json(post);
});

const createPost = asyncHandler(async (req, res) => {
  const { title, content, authorId, categoryId, tags, likesCount } = req.body;
  const newPost = await Post.create({ title, content, authorId, categoryId, tags, likesCount });
  res.status(201).json({ id: newPost._id });
});

const updatePost = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid post id');
    err.statusCode = 400;
    throw err;
  }
  const { title, content, authorId, categoryId, tags, likesCount } = req.body;
  const updated = await Post.findByIdAndUpdate(
    req.params.id,
    { title, content, authorId, categoryId, tags, likesCount },
    { new: true, runValidators: true }
  );
  if (!updated) {
    const err = new Error('Post not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(204).send();
});

const deletePost = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid post id');
    err.statusCode = 400;
    throw err;
  }
  const deleted = await Post.findByIdAndDelete(req.params.id);
  if (!deleted) {
    const err = new Error('Post not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ message: 'Post deleted successfully' });
});

module.exports = { getAllPosts, getSinglePost, createPost, updatePost, deletePost };
