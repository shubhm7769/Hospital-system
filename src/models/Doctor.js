const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Doctor = sequelize.define('Doctor', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    specialization: {
        type: DataTypes.STRING
    },
    availability: {
        type: DataTypes.TEXT
    }
}, {
    tableName: 'doctors',
    timestamps: true,
    updatedAt: false
});

module.exports = Doctor;
