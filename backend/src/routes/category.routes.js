const express = require('express');

const router = express.Router();

const categoryController = require('../controllers/category.controller');

// Get all categories by restaurant ID
router.get(
    '/:restaurantId',
    categoryController.getAllCategories
);

module.exports = router;