const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Inspetor = sequelize.define('Inspetor', {

    codinspetor: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    email: {
        type: DataTypes.STRING(100),
        allowNull: false
    }

}, {
    tableName: 'inspetores',
    timestamps: false
});

module.exports = Inspetor;