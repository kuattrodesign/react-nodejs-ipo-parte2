const Marca = require('../models/Marca');

exports.listar = async (req, res) => {
    try {
        const marcas = await Marca.findAll();

        res.json(marcas);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.obter = async (req, res) => {
    try {

        const marca = await Marca.findByPk(req.params.id);

        if (!marca) {
            return res.status(404).json({
                mensagem: 'Marca não encontrada'
            });
        }

        res.json(marca);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.inserir = async (req, res) => {
    try {

        const novaMarca = await Marca.create({
            marca: req.body.marca
        });

        res.status(201).json(novaMarca);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.alterar = async (req, res) => {
    try {

        const [updated] = await Marca.update(
            {
                marca: req.body.marca
            },
            {
                where: {
                    codmarca: req.params.id
                }
            }
        );

        if (!updated) {
            return res.status(404).json({
                mensagem: 'Marca não encontrada'
            });
        }

        const marcaAtualizada = await Marca.findByPk(req.params.id);

        res.json(marcaAtualizada);

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};

exports.apagar = async (req, res) => {
    try {

        const deleted = await Marca.destroy({
            where: {
                codmarca: req.params.id
            }
        });

        if (!deleted) {
            return res.status(404).json({
                mensagem: 'Marca não encontrada'
            });
        }

        res.json({
            mensagem: 'Marca eliminada com sucesso'
        });

    } catch (error) {
        res.status(500).json({
            erro: error.message
        });
    }
};