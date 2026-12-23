const mongoose = require('mongoose');

// The shape of each document in the "users" collection
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required.'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters.'],
    maxlength: [50, 'Name must be 50 characters or fewer.']
  },
  email: {
    type: String,
    required: [true, 'Email is required.'],
    unique: true,      // creates a unique index in MongoDB
    trim: true,
    lowercase: true,   // so A@x.com and a@x.com count as the same email
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address.']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
