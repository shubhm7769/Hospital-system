const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Ward = sequelize.define('Ward', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    type: {
        type: DataTypes.ENUM('General', 'Semi-Private', 'Deluxe', 'ICU', 'NICU'),
        allowNull: false
    },
    capacity: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    tableName: 'wards',
    timestamps: true
});

module.exports = Ward;
