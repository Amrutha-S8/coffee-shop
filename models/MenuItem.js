const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Hot Beverages', 'Cold Beverages', 'Refreshment', 'Special Combos', 'Dessert', 'Burger & French Fries']
  },
  description: String,
  price: { type: Number, required: true },
  image: String,
  available: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', menuItemSchema);
