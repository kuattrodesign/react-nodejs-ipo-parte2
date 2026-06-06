const express = require('express');
const router = express.Router();

const veiculoController =
    require('../controllers/veiculoController');

router.get('/', veiculoController.listar);

router.get('/:id', veiculoController.obter);

router.post('/', veiculoController.inserir);

router.put('/:id', veiculoController.alterar);

router.delete('/:id', veiculoController.apagar);

module.exports = router;