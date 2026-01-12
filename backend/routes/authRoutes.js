const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Registration endpoints
router.post('/register-options', authController.generateRegistrationOptions);
router.post('/register-verify', authController.verifyRegistration);

// Authentication endpoints
router.post('/login-options', authController.generateAuthenticationOptions);
router.post('/login-verify', authController.verifyAuthentication);

module.exports = router;