const express = require('express');
const router = express.Router();

const inspecaoController =
    require('../controllers/inspecaoController');

router.get('/', inspecaoController.listar);

router.get('/:id', inspecaoController.obter);

router.post('/', inspecaoController.inserir);

router.put('/:id', inspecaoController.alterar);

router.delete('/:id', inspecaoController.apagar);

module.exports = router;