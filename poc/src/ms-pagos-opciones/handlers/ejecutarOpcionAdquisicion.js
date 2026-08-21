const dynamo = require('../../storage/dynamo.mock');
const eventBridge = require('../../eventbus/eventBridge.mock');

// Lambda: EjecutarOpcionAdquisicion -> POST /adquisicion/ejecutar
async function ejecutarOpcionAdquisicion(req, res) {
  const { solicitudId } = req.body;

  const solicitud = dynamo.solicitudes.get(solicitudId);
  const cuotas = dynamo.cuotasYPagos.get(solicitudId);
  if (!solicitud || !cuotas) return res.status(404).json({ error: 'Solicitud o cronograma no encontrado' });

  // 10. Valida saldo 0 y transfiere título
  if (cuotas.saldoPendiente > 0) {
    return res.status(400).json({
      error: `Saldo pendiente de S/ ${cuotas.saldoPendiente}, no se puede ejecutar la opción de adquisición`,
    });
  }
  if (cuotas.titularidadTransferida) {
    return res.status(409).json({ error: 'La titularidad ya fue transferida' });
  }

  dynamo.cuotasYPagos.update(solicitudId, { titularidadTransferida: true, transferidaEn: new Date().toISOString() });
  const actualizada = dynamo.solicitudes.update(solicitudId, { estado: 'FINALIZADO' });

  await eventBridge.publish('PropiedadTransferida', { solicitudId, email: solicitud.email });

  res.json(actualizada);
}

module.exports = { ejecutarOpcionAdquisicion };
