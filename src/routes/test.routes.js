const express = require('express');
const router = express.Router();
const testController = require('../controllers/test.controller');

/**
 * @route   GET /api/test/connections
 * @desc    Test Google Drive and Zoho CRM connections
 * @access  Public
 */
router.get('/connections', testController.testConnections);

module.exports = router;

