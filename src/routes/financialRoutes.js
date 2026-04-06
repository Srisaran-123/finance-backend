const express = require('express');
const router = express.Router();

const financialController = require('../controllers/financialController');
const { checkRole } = require('../middleware/authMiddleware');

// Create Financial Record (Admin only)
router.post('/records', checkRole('admin'), financialController.createRecord);

// Get All Records (Admin + Analyst)
router.get('/records', checkRole('admin', 'analyst'), financialController.getRecords);

// Get Dashboard Summary (Admin + Analyst)
router.get('/summary', checkRole('admin', 'analyst'), financialController.getSummary);

module.exports = router;