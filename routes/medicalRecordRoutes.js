const express = require('express');
const { getAllRecords, createOrUpdateRecord } = require('../controllers/medicalRecordController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', protect, getAllRecords);
router.post('/', protect, createOrUpdateRecord);

module.exports = router;
