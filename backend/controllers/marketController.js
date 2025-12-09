const { MarketPrice } = require('../models');

// @desc    Get Market Prices
// @route   GET /api/market
const getMarketPrices = async (req, res) => {
    try {
        const prices = await MarketPrice.findAll();
        res.json(prices);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getMarketPrices
};
