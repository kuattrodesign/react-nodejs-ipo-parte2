const express = require('express');
const router = express.Router();

const clienteController = require('../controllers/clienteController');

router.get('/', clienteController.listar);

router.get('/:id', clienteController.obter);

router.post('/', clienteController.inserir);

router.put('/:id', clienteController.alterar);

router.delete('/:id', clienteController.apagar);

module.exports = router;