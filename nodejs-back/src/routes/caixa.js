const express = require('express');
const router = express.Router();
const controller = require('../controllers/financeiroController');

router.post('/cadastrarMovimentacao', controller.cadastrarMovimentacao);
router.post('/cadastrarCupom', controller.cadastrarCupom);
router.get('/listarMovimentacoes', controller.listarMovimentacoes);
router.get('/listarCupons', controller.listarCupons);
router.get('/validarCupom', controller.validarCupom);
router.put('/editarMovimentacao/:id', controller.editarMovimentacao);
router.delete('/deletarMovimentacao/:id', controller.deletarMovimentacao);

// Caixa
router.get('/obterCaixa', controller.obterCaixa);

module.exports = router;
