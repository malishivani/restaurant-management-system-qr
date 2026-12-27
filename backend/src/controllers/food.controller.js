const foodService = require('../services/food.service');

// Get all available food items
const getAllFoods = async (req, res) => {

    try {

        const { restaurantId } = req.params;

        const foods = await foodService.getAllFoods(
            restaurantId
        );

        return res.status(200).json({
            success: true,
            message: 'Food items fetched successfully',
            total: foods.length,
            data: foods
        });

    } catch (error) {

        console.error('Food Error:', error.message);

        const statusCode = error.statusCode === 400 ? 400 : 500;

        return res.status(statusCode).json({
            success: false,
            message: statusCode === 400
                ? error.message
                : 'Internal server error'
        });
    }
};

// Get food items by category
const getFoodsByCategory = async (req, res) => {

    try {

        const { restaurantId, categoryId } = req.params;

        const foods = await foodService.getFoodsByCategory(
            restaurantId,
            categoryId
        );

        return res.status(200).json({
            success: true,
            message: 'Category food items fetched successfully',
            total: foods.length,
            data: foods
        });

    } catch (error) {

        console.error('Category Food Error:', error.message);

        const statusCode = error.statusCode === 400 ? 400 : 500;

        return res.status(statusCode).json({
            success: false,
            message: statusCode === 400
                ? error.message
                : 'Internal server error'
        });
    }
};

// Get complete food details by ID
const getFoodById = async (req, res) => {

    try {

        const { restaurantId, foodId } = req.params;

        const food = await foodService.getFoodById(
            restaurantId,
            foodId
        );

        return res.status(200).json({
            success: true,
            message: 'Food details fetched successfully',
            data: food
        });

    } catch (error) {

        console.error('Food Details Error:', error.message);

        const statusCode = [400, 404].includes(error.statusCode)
            ? error.statusCode
            : 500;

        return res.status(statusCode).json({
            success: false,
            message: statusCode === 500
                ? 'Internal server error'
                : error.message
        });
    }
};

module.exports = {
    getAllFoods,
    getFoodsByCategory,
    getFoodById
};