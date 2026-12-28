const tableService = require('../services/table.service');

const validateTable = async (req, res) => {

    try {

        const { restaurantId, qrCode } = req.body || {};

        const table = await tableService.validateTable(
            restaurantId,
            qrCode
        );

        return res.status(200).json({
            success: true,
            message: 'Table validated successfully',
            data: table
        });

    } catch (error) {

        const status = [400, 404].includes(error.statusCode)
            ? error.statusCode
            : 500;

        return res.status(status).json({
            success: false,
            message: status === 500
                ? 'Internal server error'
                : error.message
        });

    }
};

module.exports = { validateTable };