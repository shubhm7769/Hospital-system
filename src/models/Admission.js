const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Admission = sequelize.define('Admission', {
    patient_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    bed_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    doctor_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    admission_date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    discharge_date: {
        type: DataTypes.DATE,
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('Admitted', 'Discharged'),
        defaultValue: 'Admitted'
    },
    initial_diagnosis: {
        type: DataTypes.STRING
    },
    notes: {
        type: DataTypes.TEXT
    }
}, {
    tableName: 'admissions',
    timestamps: true
});

module.exports = Admission;
