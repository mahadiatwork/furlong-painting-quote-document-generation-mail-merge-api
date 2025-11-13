const express = require('express');
const router = express.Router();
const mailMergeController = require('../controllers/mailMerge.controller');

/**
 * @route   POST /api/mail-merge/generate
 * @desc    Generate mail merge documents
 * @access  Private
 */
router.post('/generate', mailMergeController.generateDocuments);

/**
 * @route   GET /api/mail-merge/templates
 * @desc    Get available templates from Google Drive
 * @access  Private
 */
router.get('/templates', mailMergeController.getTemplates);

/**
 * @route   GET /api/mail-merge/contacts
 * @desc    Get contacts from Zoho CRM
 * @access  Private
 */
router.get('/contacts', mailMergeController.getContacts);

/**
 * @route   POST /api/mail-merge/process
 * @desc    Process mail merge for specific contacts
 * @access  Private
 */
router.post('/process', mailMergeController.processMailMerge);

module.exports = router;

