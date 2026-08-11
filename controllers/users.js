const mongoose = require('mongoose');
const User = require('../models/User');
const asyncHandler = require('../middleware/asyncHandler');

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
});

const getSingleUser = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid user id');
    err.statusCode = 400;
    throw err;
  }
  const user = await User.findById(req.params.id);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json(user);
});

const createUser = asyncHandler(async (req, res) => {
  const { username, email, displayName, avatarUrl, bio, googleId } = req.body;
  const newUser = await User.create({ username, email, displayName, avatarUrl, bio, googleId });
  res.status(201).json({ id: newUser._id });
});

const updateUser = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid user id');
    err.statusCode = 400;
    throw err;
  }
  const { username, email, displayName, avatarUrl, bio } = req.body;
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    { username, email, displayName, avatarUrl, bio },
    { new: true, runValidators: true }
  );
  if (!updated) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(204).send();
});

const deleteUser = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid user id');
    err.statusCode = 400;
    throw err;
  }
  const deleted = await User.findByIdAndDelete(req.params.id);
  if (!deleted) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ message: 'User deleted successfully' });
});

module.exports = { getAllUsers, getSingleUser, createUser, updateUser, deleteUser };
