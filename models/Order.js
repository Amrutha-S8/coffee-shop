const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  items: [{ 
    menuItemId: Number,
    name: String,
    price: Number,
    quantity: Number
  }],
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  totalAmount: Number,
  status: { type: String, default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
