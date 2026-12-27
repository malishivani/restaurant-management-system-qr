const categoryModel = require('../models/category.model');

// Get all categories by restaurant ID
const getAllCategories = async (restaurantId) => {

    const id = Number(restaurantId);

    // Validate restaurant ID
    if (!Number.isSafeInteger(id) || id <= 0) {

        const error = new Error('Invalid restaurant ID');

        error.statusCode = 400;

        throw error;
    }

    // Fetch categories from database
    const categories = await categoryModel.getAllCategories(id);

    return categories;
};

module.exports = {
    getAllCategories
};