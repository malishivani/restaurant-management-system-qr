const pool = require('../config/db');

// Get all categories for a restaurant
const getAllCategories = async (restaurantId) => {

    const query = `
        SELECT
            category_id,
            restaurant_id,
            category_name,
            category_image,
            description,
            display_order
        FROM categories
        WHERE restaurant_id = ?
        ORDER BY display_order ASC
    `;

    const [rows] = await pool.execute(
        query,
        [restaurantId]
    );

    return rows;
};

module.exports = {
    getAllCategories
};