const Inspecao = require('../models/Inspecao');
const Cliente = require('../models/Cliente');
const Inspetor = require('../models/Inspetor');
const response = require('../utils/response');

exports.listar = async (req, res) => {
    try {
        const data = await Inspecao.findAll({
            include: [
                { model: Cliente, as: 'cliente' },
                { model: Inspetor, as: 'inspetor' }
            ]
        });

        res.json(response.success(data, "Inspeções listadas"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.obter = async (req, res) => {
    try {
        const data = await Inspecao.findByPk(req.params.id, {
            include: [
                { model: Cliente, as: 'cliente' },
                { model: Inspetor, as: 'inspetor' }
            ]
        });

        if (!data)
            return res.status(404).json(response.error("Inspeção não encontrada", 404));

        res.json(response.success(data));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.inserir = async (req, res) => {
    try {
        const data = await Inspecao.create(req.body);
        res.status(201).json(response.success(data, "Inspeção criada"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.alterar = async (req, res) => {
    try {
        const [updated] = await Inspecao.update(req.body, {
            where: { codinspecao: req.params.id }
        });

        if (!updated)
            return res.status(404).json(response.error("Inspeção não encontrada", 404));

        const data = await Inspecao.findByPk(req.params.id);
        res.json(response.success(data, "Inspeção atualizada"));

    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};

exports.apagar = async (req, res) => {
    try {
        const deleted = await Inspecao.destroy({
            where: { codinspecao: req.params.id }
        });

        if (!deleted)
            return res.status(404).json(response.error("Inspeção não encontrada", 404));

        res.json(response.success(null, "Inspeção eliminada"));
    } catch (err) {
        res.status(500).json(response.error(err.message));
    }
};