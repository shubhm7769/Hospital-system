const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const LabReport = sequelize.define('LabReport', {
    patient_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    doctor_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    test_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    result_summary: {
        type: DataTypes.STRING,
        allowNull: true
    },
    result_details: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('Pending', 'Completed'),
        defaultValue: 'Pending'
    }
}, {
    tableName: 'lab_reports',
    timestamps: true
});

module.exports = LabReport;
