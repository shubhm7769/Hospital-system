const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Room = sequelize.define('Room', {
    ward_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    room_number: {
        type: DataTypes.STRING,
        allowNull: false
    },
    type: {
        type: DataTypes.STRING,
        defaultValue: 'Standard'
    }
}, {
    tableName: 'rooms',
    timestamps: true
});

module.exports = Room;
