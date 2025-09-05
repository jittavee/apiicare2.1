// api/src/routes/settingsRoutes.js

const express = require('express');
const router = express.Router();
const { getPublicSettings } = require('../controllers/settingsController');

// Endpoint นี้ไม่ต้องมีการยืนยันตัวตน
router.get('/', getPublicSettings);

module.exports = router;