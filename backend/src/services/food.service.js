const foodModel = require('../models/food.model');

// Validate ID
const validateId = (value, fieldName) => {

    const id = Number(value);

    if (!Number.isSafeInteger(id) || id <= 0) {

        const error = new Error(`Invalid ${fieldName}`);

        error.statusCode = 400;

        throw error;
    }

    return id;
};

// Get all available food items
const getAllFoods = async (restaurantId) => {

    const id = validateId(
        restaurantId,
        'restaurant ID'
    );

    const foods = await foodModel.getAllFoods(id);

    return foods;
};

// Get food items by category
const getFoodsByCategory = async (
    restaurantId,
    categoryId
) => {

    const validRestaurantId = validateId(
        restaurantId,
        'restaurant ID'
    );

    const validCategoryId = validateId(
        categoryId,
        'category ID'
    );

    const foods = await foodModel.getFoodsByCategory(
        validRestaurantId,
        validCategoryId
    );

    return foods;
};

// Get individual food details
const getFoodById = async (restaurantId, foodId) => {

    const validRestaurantId = validateId(
        restaurantId,
        'restaurant ID'
    );

    const validFoodId = validateId(
        foodId,
        'food ID'
    );

    const food = await foodModel.getFoodById(
        validRestaurantId,
        validFoodId
    );

    // Check whether food exists
    if (!food) {
        const error = new Error('Food item not found');
        error.statusCode = 404;
        throw error;
    }

    // Convert ingredients into an array
    food.ingredients = food.ingredients
        ? food.ingredients.split(', ')
        : [];

    // Convert potential allergens into an array
    food.potential_allergens = food.potential_allergens
        ? food.potential_allergens.split(', ')
        : [];

    return food;
};
module.exports = {
    getAllFoods,
    getFoodsByCategory,
    getFoodById
};