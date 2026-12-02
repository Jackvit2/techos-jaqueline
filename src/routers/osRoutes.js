const express = require('express');
const router = express.Router();
const osApiController = require('../controllers/osApiController');

router.get('/os', osApiController.listarTodas);
router.post('/os', osApiController.criar);
router.put('/os/:id', osApiController.atualizar);
router.delete('/os/:id', osApiController.remover);

module.exports = router;