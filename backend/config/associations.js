const Cliente = require('../models/Cliente');
const Marca = require('../models/Marca');
const Veiculo = require('../models/Veiculo');
const Inspetor = require('../models/Inspetor');
const Inspecao = require('../models/Inspecao');

console.log('ASSOCIATIONS LOADED');

Cliente.hasMany(Veiculo, {
    foreignKey: 'codcli',
    as: 'veiculos'
});

Veiculo.belongsTo(Cliente, {
    foreignKey: 'codcli',
    as: 'cliente'
});

Marca.hasMany(Veiculo, {
    foreignKey: 'codmarca',
    as: 'veiculos'
});

Veiculo.belongsTo(Marca, {
    foreignKey: 'codmarca',
    as: 'marca'
});

Cliente.hasMany(Inspecao, {
    foreignKey: 'codcli',
    as: 'inspecoes'
});

Inspecao.belongsTo(Cliente, {
    foreignKey: 'codcli',
    as: 'cliente'
});

Inspetor.hasMany(Inspecao, {
    foreignKey: 'codinspetor',
    as: 'inspecoes'
});

Inspecao.belongsTo(Inspetor, {
    foreignKey: 'codinspetor',
    as: 'inspetor'
});

console.log(Veiculo.associations);

module.exports = {
    Cliente,
    Marca,
    Veiculo,
    Inspetor,
    Inspecao
};