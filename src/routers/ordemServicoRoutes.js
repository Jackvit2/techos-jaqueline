const express = require('express');
const router = express.Router();
const ordemServicoController = require('../controllers/ordemservicocontroller');

router.get('/', (req, res) => ordemServicoController.listar(req, res));
router.post('/', (req, res) => ordemServicoController.criar(req, res));
router.patch('/:id/status', (req, res) => ordemServicoController.atualizarStatus(req, res));

module.exports = router;