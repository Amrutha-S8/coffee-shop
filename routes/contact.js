const express = require('express');
const router = express.Router();

// Store contacts in memory (replace with DB in production)
const contacts = [];

// Submit contact form
router.post('/', (req, res) => {
  const { name, email, phone, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Please fill all required fields' });
  }
  
  const contact = {
    id: contacts.length + 1,
    name,
    email,
    phone,
    message,
    status: 'new',
    createdAt: new Date()
  };
  
  contacts.push(contact);
  res.status(201).json({ message: 'Thank you! We will contact you soon.', contact });
});

// Get all contacts (admin)
router.get('/', (req, res) => {
  res.json(contacts);
});

module.exports = router;
