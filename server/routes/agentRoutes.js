const express = require('express');
const router = express.Router();
const {
  getAgents,
  getAgent,
  createAgent,
  updateAgent,
  deleteAgent,
  getAgentStats
} = require('../controllers/agentController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', getAgents);
router.get('/:id', getAgent);
router.get('/:id/stats', getAgentStats);

// Protected routes (Admin only)
router.post(
  '/',
  protect,
  authorize('admin'),
  upload.single('agentPhoto'),
  createAgent
);

router.put(
  '/:id',
  protect,
  authorize('admin'),
  upload.single('agentPhoto'),
  updateAgent
);

router.delete('/:id', protect, authorize('admin'), deleteAgent);

module.exports = router;
