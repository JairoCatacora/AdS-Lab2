const express = require('express');
const eventBridge = require('../eventbus/eventBridge.mock');
const sqs = require('../storage/sqs.mock');
const { ejecutarCronCobro } = require('../scheduler/cronCobroCuotas');

const router = express.Router();

// Debug/auditoría: ver todos los eventos publicados en 'lease-events'.
router.get('/admin/eventos', (req, res) => {
  res.json(eventBridge.getPublishedEvents());
});

// Debug: ver la Dead Letter Queue de notificaciones fallidas.
router.get('/admin/dlq', (req, res) => {
  res.json(sqs.getDLQ());
});

// 7. Ejecuta cron mensual de cobro (dispara el EventBridge Scheduler manualmente).
router.post('/admin/cron/cobro-cuotas', async (req, res) => {
  const resultado = await ejecutarCronCobro();
  res.json(resultado);
});

module.exports = router;
