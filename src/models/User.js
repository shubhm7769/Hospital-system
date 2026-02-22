const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('admin', 'doctor', 'staff'),
        allowNull: false
    },
    full_name: {
        type: DataTypes.STRING
    }
}, {
    tableName: 'users',
    timestamps: true,
    updatedAt: false,
    hooks: {
        beforeCreate: async (user) => {
            if (user.password) {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(user.password, salt);
            }
        },
        beforeUpdate: async (user) => {
            if (user.changed('password')) {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(user.password, salt);
            }
        }
    }
});

User.prototype.comparePassword = async function (candidatePassword) {
    let userPassword = this.password;
    if (userPassword && userPassword.startsWith('$2y$')) {
        userPassword = '$2a$' + userPassword.substring(4);
    }
    return await bcrypt.compare(candidatePassword, userPassword);
};

module.exports = User;
