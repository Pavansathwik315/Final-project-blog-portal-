// backend/models/Post.js

const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },       // Title of the post
  content: { type: String, required: true },     // Content/body of the post
  createdAt: { type: Date, default: Date.now }   // Timestamp when post was created
});

module.exports = mongoose.model('Post', PostSchema);