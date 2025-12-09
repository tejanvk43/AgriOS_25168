const { Scheme } = require('../models');

// @desc    Get All Schemes
// @route   GET /api/gov/schemes
const getSchemes = async (req, res) => {
    try {
        const schemes = await Scheme.findAll();
        res.json(schemes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create Scheme
// @route   POST /api/gov/schemes
const createScheme = async (req, res) => {
    try {
        const scheme = await Scheme.create(req.body);
        res.status(201).json(scheme);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getSchemes,
    createScheme
};
