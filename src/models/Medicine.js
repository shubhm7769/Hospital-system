const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Medicine = sequelize.define('Medicine', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    generic_name: {
        type: DataTypes.STRING
    },
    manufacturer: {
        type: DataTypes.STRING
    },
    expiry_date: {
        type: DataTypes.DATEONLY
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
    }
}, {
    tableName: 'medicines',
    timestamps: true
});

module.exports = Medicine;
