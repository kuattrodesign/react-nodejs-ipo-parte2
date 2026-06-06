const express = require('express');
const router = express.Router();

const inspetorController =
    require('../controllers/inspetorController');

router.get('/', inspetorController.listar);

router.get('/:id', inspetorController.obter);

router.post('/', inspetorController.inserir);

router.put('/:id', inspetorController.alterar);

router.delete('/:id', inspetorController.apagar);

module.exports = router;