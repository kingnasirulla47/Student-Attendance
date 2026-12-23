
require('dotenv').config();

// DNS workaround for MongoDB Atlas SRV lookup
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Register a new user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body || {};

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      !name.trim() ||
      !email.trim()
    ) {
      return res.status(400).json({
        message: 'Name and email are required.'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await User.findOne({
      email: normalizedEmail
    });

    if (existing) {
      return res.status(409).json({
        message: 'This email is already registered.'
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail
    });

    res.status(201).json({
      message: 'Registration successful!',
      user
    });

  } catch (error) {
    if (error.name === 'ValidationError') {
      const message = Object.values(error.errors)[0].message;
      return res.status(400).json({ message });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'This email is already registered.'
      });
    }

    console.error(error);

    res.status(500).json({
      message: 'Server error. Please try again.'
    });
  }
});

// Error handling
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({
    message: 'Invalid request.'
  });
});

// Connect to MongoDB and start server
async function start() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is missing');
    }

    console.log('MongoDB URI exists:', Boolean(process.env.MONGODB_URI));

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000
    });

    await User.init();

    console.log('Connected to MongoDB successfully!');

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('MongoDB connection failed!');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error code:', error.code);

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.error('Server:', address);
        console.error('Server error:', server.error?.message);
      }
    }

    process.exit(1);
  }
}

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected');
});

start();
