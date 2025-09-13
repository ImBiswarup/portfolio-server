const express = require('express');
const messageController = require('../Controllers/Message');

const router = express.Router();

router.post('/api/contact', messageController.postMessage);

module.exports = router;
