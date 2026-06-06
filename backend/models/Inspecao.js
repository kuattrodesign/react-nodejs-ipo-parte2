const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Inspecao = sequelize.define('Inspecao', {

    codinspecao: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    codcli: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    codmatricula: {
        type: DataTypes.STRING(20),
        allowNull: false
    },

    codinspetor: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    datainspecao: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },

    numerofaltas: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },

    descricaofaltas: {
        type: DataTypes.TEXT
    },

    aprovado: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }

}, {
    tableName: 'inspecoes',
    timestamps: false
});

module.exports = Inspecao;