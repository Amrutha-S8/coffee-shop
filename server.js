const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// MongoDB Connection (optional - works without DB too)
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/coffee-shop');
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.log('MongoDB connection failed, running without database');
  }
};

connectDB();

// Routes
app.use('/api/menu', require('./routes/menu'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/orders', require('./routes/orders'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});












