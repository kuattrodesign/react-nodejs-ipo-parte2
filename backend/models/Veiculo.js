const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Veiculo = sequelize.define('Veiculo', {

    codveiculo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    codmatricula: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true
    },

    datalivrete: {
        type: DataTypes.DATEONLY
    },

    anofabrico: {
        type: DataTypes.INTEGER
    },

    codcli: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    codmarca: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

}, {
    tableName: 'veiculos',
    timestamps: false
});

module.exports = Veiculo;