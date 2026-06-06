const Cliente = require('../models/Cliente');
const response = require('../utils/response');

exports.listar = async (req, res) => {
    try {
        const data = await Cliente.findAll();
        res.json(response.success(data, "Clientes listados"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.obter = async (req, res) => {
    try {
        const data = await Cliente.findByPk(req.params.id);

        if (!data)
            return res.status(404).json(response.error("Cliente não encontrado", 404));

        res.json(response.success(data));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.inserir = async (req, res) => {
    try {
        const data = await Cliente.create(req.body);
        res.status(201).json(response.success(data, "Cliente criado"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.alterar = async (req, res) => {
    try {
        const [updated] = await Cliente.update(req.body, {
            where: { codcli: req.params.id }
        });

        if (!updated)
            return res.status(404).json(response.error("Cliente não encontrado", 404));

        const data = await Cliente.findByPk(req.params.id);
        res.json(response.success(data, "Cliente atualizado"));

    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.apagar = async (req, res) => {
    try {
        const deleted = await Cliente.destroy({
            where: { codcli: req.params.id }
        });

        if (!deleted)
            return res.status(404).json(response.error("Cliente não encontrado", 404));

        res.json(response.success(null, "Cliente eliminado"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};