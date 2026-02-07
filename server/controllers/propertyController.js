const Property = require('../models/Property');
const path = require('path');
const fs = require('fs').promises;

/**
 * @desc    Get all properties with filters
 * @route   GET /api/properties
 * @access  Public
 */
exports.getProperties = async (req, res, next) => {
  try {
    const {
      propertyType,
      status,
      minPrice,
      maxPrice,
      city,
      state,
      bedrooms,
      bathrooms,
      search,
      page = 1,
      limit = 12,
      sort = '-createdAt'
    } = req.query;

    // Build query
    let query = { isActive: true };

    if (propertyType) query.propertyType = propertyType;
    if (status) query.status = status;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (state) query['location.state'] = new RegExp(state, 'i');
    if (bedrooms) query['features.bedrooms'] = { $gte: parseInt(bedrooms) };
    if (bathrooms) query['features.bathrooms'] = { $gte: parseInt(bathrooms) };

    // Price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const properties = await Property.find(query)
      .populate('agent', 'name email phone photo')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count
    const total = await Property.countDocuments(query);

    res.status(200).json({
      success: true,
      count: properties.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: properties
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single property
 * @route   GET /api/properties/:id
 * @access  Public
 */
exports.getProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('agent', 'name email phone whatsapp photo bio specialization');

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Increment views
    property.views += 1;
    await property.save();

    res.status(200).json({
      success: true,
      data: property
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new property
 * @route   POST /api/properties
 * @access  Private/Admin
 */
exports.createProperty = async (req, res, next) => {
  try {
    // Handle image uploads
    const images = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        images.push({
          url: `/uploads/properties/${file.filename}`,
          caption: ''
        });
      });
    }

    const propertyData = {
      ...req.body,
      images,
      // Parse JSON strings if they exist
      location: typeof req.body.location === 'string' ? JSON.parse(req.body.location) : req.body.location,
      features: typeof req.body.features === 'string' ? JSON.parse(req.body.features) : req.body.features,
      amenities: typeof req.body.amenities === 'string' ? JSON.parse(req.body.amenities) : req.body.amenities
    };

    const property = await Property.create(propertyData);

    res.status(201).json({
      success: true,
      data: property
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update property
 * @route   PUT /api/properties/:id
 * @access  Private/Admin
 */
exports.updateProperty = async (req, res, next) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Handle new image uploads
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        url: `/uploads/properties/${file.filename}`,
        caption: ''
      }));

      // Keep existing images and add new ones
      req.body.images = [...(property.images || []), ...newImages];
    }

    // Parse JSON strings if they exist
    if (typeof req.body.location === 'string') {
      req.body.location = JSON.parse(req.body.location);
    }
    if (typeof req.body.features === 'string') {
      req.body.features = JSON.parse(req.body.features);
    }
    if (typeof req.body.amenities === 'string') {
      req.body.amenities = JSON.parse(req.body.amenities);
    }

    property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: property
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete property
 * @route   DELETE /api/properties/:id
 * @access  Private/Admin
 */
exports.deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Delete associated images
    if (property.images && property.images.length > 0) {
      for (const image of property.images) {
        try {
          const imagePath = path.join(__dirname, '..', image.url);
          await fs.unlink(imagePath);
        } catch (err) {
          console.error('Error deleting image:', err);
        }
      }
    }

    await property.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get featured properties
 * @route   GET /api/properties/featured
 * @access  Public
 */
exports.getFeaturedProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ isFeatured: true, isActive: true })
      .populate('agent', 'name email phone photo')
      .sort('-createdAt')
      .limit(6);

    res.status(200).json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    next(error);
  }
};
