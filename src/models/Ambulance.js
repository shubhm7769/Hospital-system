const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Ambulance = sequelize.define('Ambulance', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    vehicle_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    ambulance_type: {
        type: DataTypes.ENUM('Basic', 'ALS', 'BLS', 'Cardiac Specialist'),
        defaultValue: 'Basic'
    },
    model: {
        type: DataTypes.STRING
    },
    driver_name: {
        type: DataTypes.STRING
    },
    driver_contact: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.ENUM('Available', 'On Duty', 'Maintenance'),
        defaultValue: 'Available'
    },
    facilities: {
        type: DataTypes.TEXT, // Storing as comma-separated values
        get() {
            const rawValue = this.getDataValue('facilities');
            return rawValue ? rawValue.split(',') : [];
        },
        set(val) {
            this.setDataValue('facilities', Array.isArray(val) ? val.join(',') : val);
        }
    },
    last_location: {
        type: DataTypes.STRING,
        defaultValue: 'Hospital Station'
    }
}, {
    tableName: 'ambulances',
    timestamps: true
});

module.exports = Ambulance;
