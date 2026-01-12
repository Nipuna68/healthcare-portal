const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const verifyToken = require('../middleware/authMiddleware');

// All routes require authentication
router.use(verifyToken);

// Patient routes
router.get('/profile', patientController.getProfile);
router.get('/records', patientController.getMedicalRecords);
router.get('/records/:recordId', patientController.getRecordDetails);

module.exports = router;