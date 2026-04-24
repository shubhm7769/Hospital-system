const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Billing = sequelize.define('Billing', {
    consultation_fees: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
    },
    treatment_charges: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
    },
    medicine_charges: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
    },
    total_amount: {
        type: DataTypes.VIRTUAL,
        get() {
            let total = Number(this.consultation_fees) + Number(this.treatment_charges) + Number(this.medicine_charges);
            if (this.BillingItems) {
                total = this.BillingItems.reduce((sum, item) => sum + Number(item.amount), 0);
            }
            return total.toFixed(2);
        }
    },
    payment_status: {
        type: DataTypes.ENUM('Unpaid', 'Paid'),
        defaultValue: 'Unpaid'
    },
    payment_method: {
        type: DataTypes.ENUM('Cash', 'UPI', 'Credit Card', 'Debit Card'),
        defaultValue: 'Cash'
    }
}, {
    tableName: 'billing',
    timestamps: true,
    updatedAt: false
});

module.exports = Billing;
