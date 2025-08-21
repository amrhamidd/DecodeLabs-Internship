const express = require('express');
const authController = require('../controllers/authController');
const router = express.Router();

router.post('/signup-patient', authController.signupPatient);
router.post('/signup-admin', authController.signupAdmin); 
router.post('/signup', authController.signup); 
router.post('/login', authController.login);

module.exports = router;
