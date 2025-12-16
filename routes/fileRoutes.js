const express = require('express');
const upload = require('../middleware/upload');
const { uploadFile, downloadFile } = require('../controllers/fileController');

const router = express.Router();

router.post('/upload', upload.single('file'), uploadFile);

router.get('/download/:fileName', downloadFile);

module.exports = router;
