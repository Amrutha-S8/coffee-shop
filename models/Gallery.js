const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: String,
  image: { type: String, required: true },
  category: String,
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
