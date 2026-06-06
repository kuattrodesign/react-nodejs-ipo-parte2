const Cliente = require('../models/Cliente');

exports.listar = async (req, res) => {
    try {
        const clientes = await Cliente.findAll();
        res.json(clientes);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};

exports.obter = async (req, res) => {
    try {
        const cliente = await Cliente.findByPk(req.params.id);

        if (!cliente) {
            return res.status(404).json({
                mensagem: 'Cliente não encontrado'
            });
        }

        res.json(cliente);

    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};

exports.inserir = async (req, res) => {
    try {
        const cliente = await Cliente.create(req.body);

        res.status(201).json(cliente);

    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};

exports.alterar = async (req, res) => {
    try {

        const [updated] = await Cliente.update(
            req.body,
            {
                where: {
                    codcli: req.params.id
                }
            }
        );

        if (!updated) {
            return res.status(404).json({
                mensagem: 'Cliente não encontrado'
            });
        }

        res.json({
            mensagem: 'Cliente atualizado'
        });

    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};

exports.apagar = async (req, res) => {
    try {

        const deleted = await Cliente.destroy({
            where: {
                codcli: req.params.id
            }
        });

        if (!deleted) {
            return res.status(404).json({
                mensagem: 'Cliente não encontrado'
            });
        }

        res.json({
            mensagem: 'Cliente eliminado'
        });

    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
};