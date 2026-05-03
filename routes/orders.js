const express = require('express');
const router = express.Router();

const orders = [];

router.post('/', (req, res) => {
  const { items, customerName, customerEmail, customerPhone, totalAmount } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'No items in order' });
  }
  
  const order = {
    id: orders.length + 1,
    items,
    customerName,
    customerEmail,
    customerPhone,
    totalAmount,
    status: 'pending',
    createdAt: new Date()
  };
  
  orders.push(order);
  res.status(201).json({ message: 'Order placed successfully!', order });
});

router.get('/', (req, res) => {
  res.json(orders);
});

module.exports = router;
