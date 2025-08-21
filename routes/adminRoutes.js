const express = require('express');
const { createUserByAdmin } = require('../controllers/adminController');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/create-user', protect, restrictTo('admin'), createUserByAdmin);

module.exports = router;
