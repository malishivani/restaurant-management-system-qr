require('dotenv').config();

const pool = require('./src/config/db');

async function testDatabase() {
    try {

        // Fetch restaurant details
        const [restaurants] = await pool.query(
            'SELECT restaurant_id, restaurant_name FROM restaurants'
        );

        console.log('MySQL Connected Successfully!');

        console.log('Restaurant Details:');
        console.table(restaurants);

        // Fetch available food count
        const [menu] = await pool.query(
            `SELECT COUNT(*) AS total_items
             FROM menu_items
             WHERE is_available = 1`
        );

        console.log('Available Menu Items:');
        console.table(menu);

    } catch (error) {

        console.error('Database Connection Failed!');
        console.error(error.message);

        process.exitCode = 1;

    } finally {

        await pool.end();

    }
}

testDatabase();