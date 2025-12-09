const express = require('express');
const router = express.Router();
const { getSchemes, createScheme } = require('../controllers/schemeController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getSchemes);
router.post('/', protect, createScheme);

module.exports = router;
