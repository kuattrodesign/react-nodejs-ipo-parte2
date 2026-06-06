const Veiculo = require('../models/Veiculo');
const Cliente = require('../models/Cliente');
const Marca = require('../models/Marca');
const response = require('../utils/response');

exports.listar = async (req, res) => {

    console.log(
        'ASSOCIAÇÕES:',
        Object.keys(Veiculo.associations)
    );

    try {

        const data = await Veiculo.findAll({
            include: [
                { model: Cliente, as: 'cliente' },
                { model: Marca, as: 'marca' }
            ]         
        });

        res.json(
            response.success(data, "Veículos listados")
        );

    } catch (err) {
        res.status(500).json(
            response.error("aiaiai" + err.message)
        );
    }
};

exports.obter = async (req, res) => {
    try {
        const data = await Veiculo.findByPk(req.params.id, {
            include: [
                { model: Cliente, as: 'cliente' },
                { model: Marca, as: 'marca' }
            ]
        });

        if (!data) {
            return res.status(404).json(
                response.error("Veículo não encontrado", 404)
            );
        }

        res.json(
            response.success(data)
        );

    } catch (err) {
        res.status(500).json(
            response.error(err.message)
        );
    }
};

exports.inserir = async (req, res) => {
    try {
        const data = await Veiculo.create({
            codmatricula: req.body.codmatricula,
            datalivrete: req.body.datalivrete,
            anofabrico: req.body.anofabrico,
            codcli: req.body.codcli,
            codmarca: req.body.codmarca
        });

        res.status(201).json(
            response.success(data, "Veículo criado")
        );

    } catch (err) {
        res.status(500).json(
            response.error(err.message)
        );
    }
};

exports.alterar = async (req, res) => {
    try {
        const [updated] = await Veiculo.update(req.body, {
            where: {
                codveiculo: req.params.id
            }
        });

        if (!updated) {
            return res.status(404).json(
                response.error("Veículo não encontrado", 404)
            );
        }

        const data = await Veiculo.findByPk(req.params.id);

        res.json(
            response.success(data, "Veículo atualizado")
        );

    } catch (err) {
        res.status(500).json(
            response.error(err.message)
        );
    }
};

exports.apagar = async (req, res) => {
    try {
        const deleted = await Veiculo.destroy({
            where: {
                codveiculo: req.params.id
            }
        });

        if (!deleted) {
            return res.status(404).json(
                response.error("Veículo não encontrado", 404)
            );
        }

        res.json(
            response.success(null, "Veículo eliminado")
        );

    } catch (err) {
        res.status(500).json(
            response.error(err.message)
        );
    }
};