const Inspecao = require('../models/Inspecao');
const Cliente = require('../models/Cliente');
const Inspetor = require('../models/Inspetor');

exports.listar = async (req, res) => {
    try {

        const inspecoes = await Inspecao.findAll({
            include: [
                {
                    model: Cliente,
                    as: 'cliente'
                },
                {
                    model: Inspetor,
                    as: 'inspetor'
                }
            ]
        });

        res.json(inspecoes);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.obter = async (req, res) => {
    try {

        const inspecao = await Inspecao.findByPk(
            req.params.id,
            {
                include: [
                    {
                        model: Cliente,
                        as: 'cliente'
                    },
                    {
                        model: Inspetor,
                        as: 'inspetor'
                    }
                ]
            }
        );

        if (!inspecao) {
            return res.status(404).json({
                mensagem: 'Inspeção não encontrada'
            });
        }

        res.json(inspecao);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.inserir = async (req, res) => {
    try {

        const novaInspecao = await Inspecao.create({
            codcli: req.body.codcli,
            codmatricula: req.body.codmatricula,
            codinspetor: req.body.codinspetor,
            datainspecao: req.body.datainspecao,
            numerofaltas: req.body.numerofaltas,
            descricaofaltas: req.body.descricaofaltas,
            aprovado: req.body.aprovado
        });

        res.status(201).json(novaInspecao);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.alterar = async (req, res) => {
    try {

        const [updated] = await Inspecao.update(
            req.body,
            {
                where: {
                    codinspecao: req.params.id
                }
            }
        );

        if (!updated) {
            return res.status(404).json({
                mensagem: 'Inspeção não encontrada'
            });
        }

        const inspecaoAtualizada =
            await Inspecao.findByPk(req.params.id);

        res.json(inspecaoAtualizada);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.apagar = async (req, res) => {
    try {

        const deleted = await Inspecao.destroy({
            where: {
                codinspecao: req.params.id
            }
        });

        if (!deleted) {
            return res.status(404).json({
                mensagem: 'Inspeção não encontrada'
            });
        }

        res.json({
            mensagem: 'Inspeção eliminada com sucesso'
        });

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};