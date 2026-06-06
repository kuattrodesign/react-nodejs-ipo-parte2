const express = require('express');
const router = express.Router();

const marcaController = require('../controllers/marcaController');

router.get('/', marcaController.listar);

router.get('/:id', marcaController.obter);

router.post('/', marcaController.inserir);

router.put('/:id', marcaController.alterar);

router.delete('/:id', marcaController.apagar);

module.exports = router;