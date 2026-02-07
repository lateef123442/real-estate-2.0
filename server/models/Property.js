const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: 2000
  },
  propertyType: {
    type: String,
    required: [true, 'Property type is required'],
    enum: ['House', 'Apartment', 'Villa', 'Condo', 'Townhouse', 'Land', 'Commercial', 'Office']
  },
  status: {
    type: String,
    required: true,
    enum: ['For Sale', 'For Rent', 'Sold', 'Rented'],
    default: 'For Sale'
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  location: {
    address: {
      type: String,
      required: [true, 'Address is required']
    },
    city: {
      type: String,
      required: [true, 'City is required']
    },
    state: {
      type: String,
      required: [true, 'State is required']
    },
    zipCode: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  features: {
    bedrooms: {
      type: Number,
      default: 0
    },
    bathrooms: {
      type: Number,
      default: 0
    },
    area: {
      type: Number,
      required: [true, 'Area is required']
    },
    areaUnit: {
      type: String,
      enum: ['sqft', 'sqm'],
      default: 'sqft'
    },
    parking: {
      type: Number,
      default: 0
    },
    yearBuilt: Number
  },
  amenities: [{
    type: String
  }],
  images: [{
    url: String,
    caption: String
  }],
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent',
    required: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for search and filter performance
propertySchema.index({ title: 'text', description: 'text' });
propertySchema.index({ propertyType: 1, status: 1, price: 1 });
propertySchema.index({ 'location.city': 1, 'location.state': 1 });
propertySchema.index({ isFeatured: -1, createdAt: -1 });

module.exports = mongoose.model('Property', propertySchema);
