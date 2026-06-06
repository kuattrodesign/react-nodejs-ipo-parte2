const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('Cliente', {

  codcli: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  nome: DataTypes.STRING,

  morada: DataTypes.STRING,

  nif: DataTypes.STRING

}, {
  tableName: 'clientes',
  timestamps: false
});

module.exports = Cliente;