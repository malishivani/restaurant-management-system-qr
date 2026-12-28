const tableModel = require('../models/table.model');

const validateTable = async (restaurantId, qrCode) => {

    const id = Number(restaurantId);

    if (
        !Number.isSafeInteger(id) ||
        id <= 0 ||
        typeof qrCode !== 'string' ||
        !qrCode.trim() ||
        qrCode.length > 100
    ) {
        const error = new Error('Invalid QR code');
        error.statusCode = 400;
        throw error;
    }

    const table = await tableModel.getTableByQRCode(
        id,
        qrCode.trim()
    );

    if (!table) {
        const error = new Error('Invalid or inactive table');
        error.statusCode = 404;
        throw error;
    }

    return table;
};

module.exports = { validateTable };