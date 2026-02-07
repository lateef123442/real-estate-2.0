const Agent = require('../models/Agent');
const Property = require('../models/Property');
const path = require('path');
const fs = require('fs').promises;

/**
 * @desc    Get all agents
 * @route   GET /api/agents
 * @access  Public
 */
exports.getAgents = async (req, res, next) => {
  try {
    const { search, specialization, isActive = true, page = 1, limit = 12 } = req.query;

    let query = {};

    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    if (specialization) {
      query.specialization = specialization;
    }

    if (search) {
      query.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const agents = await Agent.find(query)
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Agent.countDocuments(query);

    res.status(200).json({
      success: true,
      count: agents.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: agents
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single agent
 * @route   GET /api/agents/:id
 * @access  Public
 */
exports.getAgent = async (req, res, next) => {
  try {
    const agent = await Agent.findById(req.params.id);

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found'
      });
    }

    // Get agent's properties
    const properties = await Property.find({ agent: req.params.id, isActive: true })
      .select('title price propertyType status location images')
      .limit(6);

    res.status(200).json({
      success: true,
      data: {
        agent,
        properties
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new agent
 * @route   POST /api/agents
 * @access  Private/Admin
 */
exports.createAgent = async (req, res, next) => {
  try {
    // Handle photo upload
    if (req.file) {
      req.body.photo = `/uploads/agents/${req.file.filename}`;
    }

    // Parse socialMedia if it's a string
    if (typeof req.body.socialMedia === 'string') {
      req.body.socialMedia = JSON.parse(req.body.socialMedia);
    }

    const agent = await Agent.create(req.body);

    res.status(201).json({
      success: true,
      data: agent
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update agent
 * @route   PUT /api/agents/:id
 * @access  Private/Admin
 */
exports.updateAgent = async (req, res, next) => {
  try {
    let agent = await Agent.findById(req.params.id);

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found'
      });
    }

    // Handle new photo upload
    if (req.file) {
      // Delete old photo if it exists and is not default
      if (agent.photo && agent.photo !== 'default-agent.jpg') {
        try {
          const oldPhotoPath = path.join(__dirname, '..', agent.photo);
          await fs.unlink(oldPhotoPath);
        } catch (err) {
          console.error('Error deleting old photo:', err);
        }
      }
      req.body.photo = `/uploads/agents/${req.file.filename}`;
    }

    // Parse socialMedia if it's a string
    if (typeof req.body.socialMedia === 'string') {
      req.body.socialMedia = JSON.parse(req.body.socialMedia);
    }

    agent = await Agent.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: agent
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete agent
 * @route   DELETE /api/agents/:id
 * @access  Private/Admin
 */
exports.deleteAgent = async (req, res, next) => {
  try {
    const agent = await Agent.findById(req.params.id);

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found'
      });
    }

    // Check if agent has properties
    const propertiesCount = await Property.countDocuments({ agent: req.params.id });

    if (propertiesCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete agent. Agent has ${propertiesCount} associated properties. Please reassign or delete those properties first.`
      });
    }

    // Delete photo if not default
    if (agent.photo && agent.photo !== 'default-agent.jpg') {
      try {
        const photoPath = path.join(__dirname, '..', agent.photo);
        await fs.unlink(photoPath);
      } catch (err) {
        console.error('Error deleting photo:', err);
      }
    }

    await agent.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Agent deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get agent statistics
 * @route   GET /api/agents/:id/stats
 * @access  Public
 */
exports.getAgentStats = async (req, res, next) => {
  try {
    const agent = await Agent.findById(req.params.id);

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found'
      });
    }

    const totalProperties = await Property.countDocuments({ agent: req.params.id });
    const activeProperties = await Property.countDocuments({ agent: req.params.id, isActive: true });
    const soldProperties = await Property.countDocuments({ agent: req.params.id, status: 'Sold' });

    res.status(200).json({
      success: true,
      data: {
        totalProperties,
        activeProperties,
        soldProperties,
        experience: agent.experience,
        propertiesSold: agent.propertiesSold
      }
    });
  } catch (error) {
    next(error);
  }
};
