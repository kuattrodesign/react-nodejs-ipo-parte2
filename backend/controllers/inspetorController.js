const Inspetor = require('../models/Inspetor');
const response = require('../utils/response');

exports.listar = async (req, res) => {
    try {
        const data = await Inspetor.findAll();
        res.json(response.success(data, "Inspetores listados"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.obter = async (req, res) => {
    try {
        const data = await Inspetor.findByPk(req.params.id);

        if (!data)
            return res.status(404).json(response.error("Inspetor não encontrado", 404));

        res.json(response.success(data));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.inserir = async (req, res) => {
    try {
        const data = await Inspetor.create(req.body);
        res.status(201).json(response.success(data, "Inspetor criado"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.alterar = async (req, res) => {
    try {
        const [updated] = await Inspetor.update(req.body, {
            where: { codinspetor: req.params.id }
        });

        if (!updated)
            return res.status(404).json(response.error("Inspetor não encontrado", 404));

        const data = await Inspetor.findByPk(req.params.id);
        res.json(response.success(data, "Inspetor atualizado"));

    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.apagar = async (req, res) => {
    try {
        const deleted = await Inspetor.destroy({
            where: { codinspetor: req.params.id }
        });

        if (!deleted)
            return res.status(404).json(response.error("Inspetor não encontrado", 404));

        res.json(response.success(null, "Inspetor eliminado"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};