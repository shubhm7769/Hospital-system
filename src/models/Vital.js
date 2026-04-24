const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Vital = sequelize.define('Vital', {
    patient_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    blood_pressure: {
        type: DataTypes.STRING, // e.g., "120/80"
        allowNull: true
    },
    pulse: {
        type: DataTypes.INTEGER, // e.g., 72
        allowNull: true
    },
    temperature: {
        type: DataTypes.FLOAT, // e.g., 98.6
        allowNull: true
    },
    spo2: {
        type: DataTypes.INTEGER, // e.g., 98
        allowNull: true
    },
    sugar_level: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    respiratory_rate: {
        type: DataTypes.INTEGER, // e.g., 18
        allowNull: true
    },
    weight: {
        type: DataTypes.FLOAT, // in kg
        allowNull: true
    },
    height: {
        type: DataTypes.FLOAT, // in cm
        allowNull: true
    },
    recorded_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'vitals',
    timestamps: false
});

module.exports = Vital;
