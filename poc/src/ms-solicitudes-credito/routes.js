const express = require('express');
const { crearSolicitud } = require('./handlers/crearSolicitud');
const { evaluarRiesgo } = require('./handlers/evaluarRiesgo');
const { getSolicitud } = require('./handlers/getSolicitud');

const router = express.Router();

// 2. Solicitud de Financiamiento (Empresa -> Lea$e)
router.post('/solicitudes', crearSolicitud);
router.get('/solicitudes/:id', getSolicitud);

// 3. Evaluación de Riesgo (Julia aprueba/rechaza)
router.post('/evaluaciones/aprobar', evaluarRiesgo);

module.exports = router;
