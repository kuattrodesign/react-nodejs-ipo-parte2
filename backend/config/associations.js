const Cliente = require('../models/Cliente');
const Marca = require('../models/Marca');
const Veiculo = require('../models/Veiculo');
const Inspetor = require('../models/Inspetor');
const Inspecao = require('../models/Inspecao');

//
// CLIENTE -> VEICULOS
//

Cliente.hasMany(Veiculo, {
    foreignKey: 'codcli'
});

Veiculo.belongsTo(Cliente, {
    foreignKey: 'codcli'
});

//
// MARCA -> VEICULOS
//

Marca.hasMany(Veiculo, {
    foreignKey: 'codmarca'
});

Veiculo.belongsTo(Marca, {
    foreignKey: 'codmarca'
});

//
// CLIENTE -> INSPECOES
//

Cliente.hasMany(Inspecao, {
    foreignKey: 'codcli'
});

Inspecao.belongsTo(Cliente, {
    foreignKey: 'codcli'
});

//
// INSPETOR -> INSPECOES
//

Inspetor.hasMany(Inspecao, {
    foreignKey: 'codinspetor'
});

Inspecao.belongsTo(Inspetor, {
    foreignKey: 'codinspetor'
});

module.exports = {
    Cliente,
    Marca,
    Veiculo,
    Inspetor,
    Inspecao
};