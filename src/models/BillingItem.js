const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BillingItem = sequelize.define('BillingItem', {
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00
    }
}, {
    tableName: 'billing_items',
    timestamps: false
});

module.exports = BillingItem;
