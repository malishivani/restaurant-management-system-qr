const express = require('express');

const router = express.Router();

const tableController = require('../controllers/table.controller');

router.post('/validate', tableController.validateTable);

module.exports = router;