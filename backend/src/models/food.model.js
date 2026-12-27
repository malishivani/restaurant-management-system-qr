const pool = require('../config/db');

// Get all available food items
const getAllFoods = async (restaurantId) => {

    const query = `
        SELECT
            m.food_id,
            m.category_id,
            c.category_name,
            c.restaurant_id,
            m.food_name,
            m.description,
            m.price,
            m.half_price,
            m.quarter_price,
            m.image_url,
            m.rating,
            m.is_veg,
            m.is_popular,
            m.is_available,
            m.preparation_time

        FROM menu_items m

        INNER JOIN categories c
            ON m.category_id = c.category_id

        WHERE c.restaurant_id = ?
        AND m.is_available = 1

        ORDER BY
            c.display_order ASC,
            m.food_id ASC
    `;

    const [rows] = await pool.execute(
        query,
        [restaurantId]
    );

    return rows;
};

// Get food items by category
const getFoodsByCategory = async (
    restaurantId,
    categoryId
) => {

    const query = `
        SELECT
            m.food_id,
            m.category_id,
            c.category_name,
            c.restaurant_id,
            m.food_name,
            m.description,
            m.price,
            m.half_price,
            m.quarter_price,
            m.image_url,
            m.rating,
            m.is_veg,
            m.is_popular,
            m.is_available,
            m.preparation_time

        FROM menu_items m

        INNER JOIN categories c
            ON m.category_id = c.category_id

        WHERE c.restaurant_id = ?
        AND m.category_id = ?
        AND m.is_available = 1

        ORDER BY m.food_id ASC
    `;

    const [rows] = await pool.execute(
        query,
        [restaurantId, categoryId]
    );

    return rows;
};
// Get complete food details by food ID
const getFoodById = async (restaurantId, foodId) => {

    const query = `
        SELECT
            m.food_id,
            m.category_id,
            c.category_name,
            c.restaurant_id,
            m.food_name,
            m.description,
            m.price,
            m.half_price,
            m.quarter_price,
            m.image_url,
            m.rating,
            m.is_veg,
            m.is_popular,
            m.is_available,
            m.preparation_time,

            GROUP_CONCAT(
                DISTINCT i.ingredient_name
                ORDER BY i.ingredient_name
                SEPARATOR ', '
            ) AS ingredients,

            GROUP_CONCAT(
                DISTINCT a.allergen_name
                ORDER BY a.allergen_name
                SEPARATOR ', '
            ) AS potential_allergens,

            'Unverified' AS allergy_status

        FROM menu_items m

        INNER JOIN categories c
            ON m.category_id = c.category_id

        LEFT JOIN food_ingredients fi
            ON m.food_id = fi.food_id

        LEFT JOIN ingredients i
            ON fi.ingredient_id = i.ingredient_id

        LEFT JOIN ingredient_allergens ia
            ON i.ingredient_id = ia.ingredient_id

        LEFT JOIN allergens a
            ON ia.allergen_id = a.allergen_id

        WHERE c.restaurant_id = ?
        AND m.food_id = ?
        AND m.is_available = 1

        GROUP BY m.food_id, c.category_id
    `;

    const [rows] = await pool.execute(
        query,
        [restaurantId, foodId]
    );

    return rows[0] || null;
};

module.exports = {
    getAllFoods,
    getFoodsByCategory,
    getFoodById
};