const express = require('express');

const router = express.Router();

const foodController = require('../controllers/food.controller');

// Get all food items
router.get(
    '/:restaurantId',
    foodController.getAllFoods
);

// Get food items by category
router.get(
    '/:restaurantId/category/:categoryId',
    foodController.getFoodsByCategory
);

// Get individual food details
router.get(
    '/:restaurantId/details/:foodId',
    foodController.getFoodById
);

module.exports = router;