const express = require('express');
const { upload } = require('../middleware/upload'); 
const { uploadData } = require('../controllers/upload.controller');  

const router = express.Router();

router.post('/upload', upload.single('file'), uploadData);

module.exports = router;
