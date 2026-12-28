require('dotenv').config();

const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');
const pool = require('./src/config/db');

async function generateQR() {

    try {

        const [tables] = await pool.execute(`
            SELECT table_number, qr_code
            FROM restaurant_tables
            WHERE restaurant_id = 1
            AND is_active = 1
        `);

        const folder = path.join(__dirname, 'qr-codes');

        fs.mkdirSync(folder, { recursive: true });

        for (const table of tables) {

            const url =
                `${process.env.FRONTEND_URL}/customer/home?qr=${encodeURIComponent(table.qr_code)}`;

            await QRCode.toFile(
                path.join(folder, `table-${table.table_number}.png`),
                url,
                {
                    width: 500,
                    margin: 4,
                    errorCorrectionLevel: 'H'
                }
            );

            console.log(`Table ${table.table_number} QR generated`);
        }

    } catch (error) {

        console.error(error.message);

    } finally {

        await pool.end();

    }
}

generateQR();