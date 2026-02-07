const express = require('express');
const router = express.Router();
const {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  addNote,
  getLeadStats
} = require('../controllers/leadController');
const { protect, authorize } = require('../middleware/auth');
const { body } = require('express-validator');

// Validation
const leadValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please enter a valid email'),
  body('phone').trim().notEmpty().withMessage('Phone number is required')
];

// Public route
router.post('/', leadValidation, createLead);

// Protected routes (Admin only)
router.get('/', protect, authorize('admin'), getLeads);
router.get('/stats', protect, authorize('admin'), getLeadStats);
router.get('/:id', protect, authorize('admin'), getLead);
router.put('/:id', protect, authorize('admin'), updateLead);
router.delete('/:id', protect, authorize('admin'), deleteLead);
router.post('/:id/notes', protect, authorize('admin'), addNote);

module.exports = router;
