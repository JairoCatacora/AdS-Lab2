const express = require('express');
const { confirmarEntrega } = require('./handlers/confirmarEntrega');

const router = express.Router();

// 5. Entrega de Maquinaria (Proveedor -> Empresa)
router.post('/entregas/confirmar', confirmarEntrega);

module.exports = router;
