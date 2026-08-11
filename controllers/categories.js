const mongoose = require('mongoose');
const Category = require('../models/Category');
const asyncHandler = require('../middleware/asyncHandler');

const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find();
  res.status(200).json(categories);
});

const getSingleCategory = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid category id');
    err.statusCode = 400;
    throw err;
  }
  const category = await Category.findById(req.params.id);
  if (!category) {
    const err = new Error('Category not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json(category);
});

const createCategory = asyncHandler(async (req, res) => {
  const { name, description, slug } = req.body;
  const newCategory = await Category.create({ name, description, slug });
  res.status(201).json({ id: newCategory._id });
});

const updateCategory = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid category id');
    err.statusCode = 400;
    throw err;
  }
  const { name, description, slug } = req.body;
  const updated = await Category.findByIdAndUpdate(
    req.params.id,
    { name, description, slug },
    { new: true, runValidators: true }
  );
  if (!updated) {
    const err = new Error('Category not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(204).send();
});

const deleteCategory = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error('Invalid category id');
    err.statusCode = 400;
    throw err;
  }
  const deleted = await Category.findByIdAndDelete(req.params.id);
  if (!deleted) {
    const err = new Error('Category not found');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ message: 'Category deleted successfully' });
});

module.exports = { getAllCategories, getSingleCategory, createCategory, updateCategory, deleteCategory };
