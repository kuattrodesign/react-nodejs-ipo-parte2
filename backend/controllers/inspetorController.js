const Inspetor = require('../models/Inspetor');

exports.listar = async (req, res) => {
    try {

        const inspetores = await Inspetor.findAll();

        res.json(inspetores);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.obter = async (req, res) => {
    try {

        const inspetor = await Inspetor.findByPk(req.params.id);

        if (!inspetor) {
            return res.status(404).json({
                mensagem: 'Inspetor não encontrado'
            });
        }

        res.json(inspetor);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.inserir = async (req, res) => {
    try {

        const novoInspetor = await Inspetor.create({
            nome: req.body.nome,
            email: req.body.email
        });

        res.status(201).json(novoInspetor);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.alterar = async (req, res) => {
    try {

        const [updated] = await Inspetor.update(
            {
                nome: req.body.nome,
                email: req.body.email
            },
            {
                where: {
                    codinspetor: req.params.id
                }
            }
        );

        if (!updated) {
            return res.status(404).json({
                mensagem: 'Inspetor não encontrado'
            });
        }

        const inspetorAtualizado =
            await Inspetor.findByPk(req.params.id);

        res.json(inspetorAtualizado);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.apagar = async (req, res) => {
    try {

        const deleted = await Inspetor.destroy({
            where: {
                codinspetor: req.params.id
            }
        });

        if (!deleted) {
            return res.status(404).json({
                mensagem: 'Inspetor não encontrado'
            });
        }

        res.json({
            mensagem: 'Inspetor eliminado com sucesso'
        });

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};