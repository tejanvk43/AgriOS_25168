const express = require('express');
const router = express.Router();
const multer = require('multer');
const aiController = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');



// Configure Multer for Image Uploads
const upload = multer({ dest: 'uploads/' });

router.post('/chat', upload.single('image'), aiController.chatAgent);
router.post('/voice-audio', upload.single('image'), aiController.voiceAudio);
router.post('/diagnose', upload.single('image'), aiController.diagnosePest);
router.get('/history', aiController.getChatHistory);
router.post('/recommend', aiController.recommendCrops);
router.post('/extract-soil', upload.single('image'), aiController.extractSoilFromImage);
router.post('/market-analyze', aiController.analyzeMarket);

module.exports = router;
