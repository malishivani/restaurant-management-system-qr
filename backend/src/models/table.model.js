const pool = require('../config/db');

const getTableByQRCode = async (restaurantId, qrCode) => {

    const query = `
        SELECT
            t.table_id,
            t.restaurant_id,
            t.table_number,
            t.seating_capacity,
            t.table_status,
            t.is_active,
            r.restaurant_name

        FROM restaurant_tables t

        INNER JOIN restaurants r
        ON t.restaurant_id = r.restaurant_id

        WHERE t.restaurant_id = ?
        AND t.qr_code = ?
        AND t.is_active = 1

        LIMIT 1
    `;

    const [rows] = await pool.execute(
        query,
        [restaurantId, qrCode]
    );

    return rows[0] || null;
};

module.exports = { getTableByQRCode };