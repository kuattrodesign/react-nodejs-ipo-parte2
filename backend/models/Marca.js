const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Marca = sequelize.define('Marca', {
    
    codmarca: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    marca: {
        type: DataTypes.STRING(100),
        allowNull: false
    }

}, {
    tableName: 'marcas',
    timestamps: false
});

module.exports = Marca;