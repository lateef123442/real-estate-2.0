const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Agent name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  whatsapp: {
    type: String,
    trim: true
  },
  specialization: {
    type: String,
    trim: true,
    default: 'General'
  },
  bio: {
    type: String,
    maxlength: 500
  },
  photo: {
    type: String,
    default: 'default-agent.jpg'
  },
  experience: {
    type: Number,
    default: 0
  },
  propertiesSold: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  socialMedia: {
    facebook: String,
    twitter: String,
    instagram: String,
    linkedin: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for search performance
agentSchema.index({ name: 'text', specialization: 'text' });

module.exports = mongoose.model('Agent', agentSchema);
