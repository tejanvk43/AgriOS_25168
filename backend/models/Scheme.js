const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Scheme = sequelize.define('Scheme', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    eligibility: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING, // e.g., 'Eligible', 'Applied', 'Closed' (In a real app, this might be per-user, but for now we follow the existing UI pattern)
        defaultValue: 'Eligible'
    },
    deadline: {
        type: DataTypes.STRING,
        allowNull: true
    },
    featured: { // To allow showing in HeroCarousel
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    image_url: { // For HeroCarousel
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'schemes',
    timestamps: true
});

module.exports = Scheme;
