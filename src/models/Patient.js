const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Patient = sequelize.define('Patient', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    age: {
        type: DataTypes.INTEGER
    },
    gender: {
        type: DataTypes.ENUM('Male', 'Female', 'Other')
    },
    contact: {
        type: DataTypes.STRING
    },
    disease: {
        type: DataTypes.STRING
    },
    medical_history: {
        type: DataTypes.TEXT
    }
}, {
    tableName: 'patients',
    timestamps: true
});

module.exports = Patient;
