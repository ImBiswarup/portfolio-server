const express = require('express');
const multer = require('multer');
const { listProjects, createProject } = require('../Controllers/Projects');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

const router = express.Router();

router.get('/projects', listProjects);
router.post('/projects', upload.array('images', 5), createProject);

module.exports = router;
