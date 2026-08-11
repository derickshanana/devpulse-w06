const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    googleId: { type: String },
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    displayName: { type: String, required: true },
    avatarUrl: { type: String },
    bio: { type: String }
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: false } }
);

module.exports = mongoose.model('User', userSchema);
