const express = require('express');
const router = express.Router();
const scrapeController = require('../controllers/scrape.controller');

// POST http://localhost:3000/api/scrape-profile
router.post('/scrape-profile', scrapeController.scrapeProfile);

module.exports = router;