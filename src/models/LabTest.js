const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const LabTest = sequelize.define('LabTest', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    category: {
        type: DataTypes.STRING, // e.g., 'Biochemistry', 'Hematology', 'Radiology'
        allowNull: true,
        defaultValue: 'Biochemistry'
    }
}, {
    tableName: 'lab_tests',
    timestamps: false
});

module.exports = LabTest;
