const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bed = sequelize.define('Bed', {
    room_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    bed_number: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('Available', 'Occupied', 'Maintenance'),
        defaultValue: 'Available'
    },
    daily_charge: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
    }
}, {
    tableName: 'beds',
    timestamps: true
});

module.exports = Bed;
