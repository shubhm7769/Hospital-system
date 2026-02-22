const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Appointment = sequelize.define('Appointment', {
    appointment_date: {
        type: DataTypes.DATE
    },
    status: {
        type: DataTypes.ENUM('Scheduled', 'Completed', 'Cancelled'),
        defaultValue: 'Scheduled'
    }
}, {
    tableName: 'appointments',
    timestamps: false
});

module.exports = Appointment;
