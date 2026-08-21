const express = require('express');
const { procesarPagoCuota } = require('./handlers/procesarPagoCuota');
const { ejecutarOpcionAdquisicion } = require('./handlers/ejecutarOpcionAdquisicion');

const router = express.Router();

// 8. Pago de Cuotas (Empresa -> Lea$e)
router.post('/pagos/cuota', procesarPagoCuota);

// 9. Opción de Adquisición / Valor Residual (Empresa -> Lea$e)
router.post('/adquisicion/ejecutar', ejecutarOpcionAdquisicion);

module.exports = router;
