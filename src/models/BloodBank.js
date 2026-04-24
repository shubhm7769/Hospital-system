const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BloodBank = sequelize.define('BloodBank', {
    blood_group: {
        type: DataTypes.ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'),
        allowNull: false,
        unique: true
    },
    units: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    last_updated: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'blood_bank',
    timestamps: true
});

module.exports = BloodBank;
