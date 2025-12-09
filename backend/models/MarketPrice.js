const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const MarketPrice = sequelize.define('MarketPrice', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    mandi: {
        type: DataTypes.STRING,
        allowNull: false
    },
    crop: {
        type: DataTypes.STRING,
        allowNull: false
    },
    variety: {
        type: DataTypes.STRING,
        allowNull: true
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    trend: {
        type: DataTypes.STRING, // 'up', 'down', 'stable'
        defaultValue: 'stable'
    },
    distance: {
        type: DataTypes.STRING, // e.g. '12 km' (Storing as string for simplicity to match UI)
        allowNull: true
    },
    state: {
        type: DataTypes.STRING,
        allowNull: true // Made nullable as it's not in current UI
    },
    date: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'market_prices',
    timestamps: true
});

module.exports = MarketPrice;
