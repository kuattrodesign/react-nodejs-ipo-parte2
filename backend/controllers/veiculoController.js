const Veiculo = require('../models/Veiculo');
const Cliente = require('../models/Cliente');
const Marca = require('../models/Marca');

exports.listar = async (req, res) => {
    try {

        const veiculos = await Veiculo.findAll({
            include: [
                Cliente,
                Marca
            ]
        });

        res.json(veiculos);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.obter = async (req, res) => {
    try {

        const veiculo = await Veiculo.findByPk(
            req.params.id,
            {
                include: [
                    Cliente,
                    Marca
                ]
            }
        );

        if (!veiculo) {
            return res.status(404).json({
                mensagem: 'Veículo não encontrado'
            });
        }

        res.json(veiculo);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.inserir = async (req, res) => {
    try {

        const novoVeiculo = await Veiculo.create({
            codmatricula: req.body.codmatricula,
            datalivrete: req.body.datalivrete,
            anofabrico: req.body.anofabrico,
            codcli: req.body.codcli,
            codmarca: req.body.codmarca
        });

        res.status(201).json(novoVeiculo);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.alterar = async (req, res) => {
    try {

        const [updated] = await Veiculo.update(
            req.body,
            {
                where: {
                    codveiculo: req.params.id
                }
            }
        );

        if (!updated) {
            return res.status(404).json({
                mensagem: 'Veículo não encontrado'
            });
        }

        const veiculoAtualizado =
            await Veiculo.findByPk(req.params.id);

        res.json(veiculoAtualizado);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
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
            return res.status(404).json({
                mensagem: 'Veículo não encontrado'
            });
        }

        res.json({
            mensagem: 'Veículo eliminado com sucesso'
        });

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};