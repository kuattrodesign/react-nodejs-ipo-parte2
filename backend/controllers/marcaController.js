const Marca = require('../models/Marca');
const response = require('../utils/response');

exports.listar = async (req, res) => {
    try {
        const data = await Marca.findAll();
        res.json(response.success(data, "Marcas listadas"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.obter = async (req, res) => {
    try {
        const data = await Marca.findByPk(req.params.id);

        if (!data)
            return res.status(404).json(response.error("Marca não encontrada", 404));

        res.json(response.success(data));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.inserir = async (req, res) => {
    try {
        const data = await Marca.create(req.body);
        res.status(201).json(response.success(data, "Marca criada"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.alterar = async (req, res) => {
    try {
        const [updated] = await Marca.update(req.body, {
            where: { codmarca: req.params.id }
        });

        if (!updated)
            return res.status(404).json(response.error("Marca não encontrada", 404));

        const data = await Marca.findByPk(req.params.id);
        res.json(response.success(data, "Marca atualizada"));

    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.apagar = async (req, res) => {
    try {
        const deleted = await Marca.destroy({
            where: { codmarca: req.params.id }
        });

        if (!deleted)
            return res.status(404).json(response.error("Marca não encontrada", 404));

        res.json(response.success(null, "Marca eliminada"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};