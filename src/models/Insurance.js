const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Insurance = sequelize.define('Insurance', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    policy_type: {
        type: DataTypes.ENUM('Patient', 'Asset', 'Infrastructure', 'Medical Equipment', 'Staff'),
        allowNull: false
    },
    policy_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    provider: {
        type: DataTypes.STRING,
        allowNull: false
    },
    coverage_amount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false
    },
    premium_amount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false
    },
    expiry_date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('Active', 'Expired', 'Pending', 'Cancelled'),
        defaultValue: 'Active'
    },
    patient_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'Patients',
            key: 'id'
        }
    },
    asset_name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    remarks: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    timestamps: true
});

module.exports = Insurance;
