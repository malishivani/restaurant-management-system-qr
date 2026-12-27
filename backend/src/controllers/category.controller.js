const categoryService = require('../services/category.service');

// Get all categories
const getAllCategories = async (req, res) => {

    try {

        const { restaurantId } = req.params;

        const categories = await categoryService.getAllCategories(
            restaurantId
        );

        return res.status(200).json({
            success: true,
            message: 'Categories fetched successfully',
            total: categories.length,
            data: categories
        });

    } catch (error) {

        console.error('Category Error:', error.message);

        const statusCode = error.statusCode === 400 ? 400 : 500;

        return res.status(statusCode).json({
            success: false,
            message: statusCode === 400
                ? error.message
                : 'Internal server error'
        });

    }
};

module.exports = {
    getAllCategories
};