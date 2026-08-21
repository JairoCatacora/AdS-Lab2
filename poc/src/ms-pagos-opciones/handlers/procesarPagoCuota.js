const dynamo = require('../../storage/dynamo.mock');
const eventBridge = require('../../eventbus/eventBridge.mock');

// Lambda: ProcesarPagoCuota -> POST /pagos/cuota
async function procesarPagoCuota(req, res) {
  const { solicitudId, numeroCuota } = req.body;

  const solicitud = dynamo.solicitudes.get(solicitudId);
  const cuotas = dynamo.cuotasYPagos.get(solicitudId);
  if (!solicitud || !cuotas) return res.status(404).json({ error: 'Solicitud o cronograma no encontrado' });
  if (!['EQUIPO_ENTREGADO', 'EN_CURSO'].includes(solicitud.estado)) {
    return res.status(409).json({ error: `No se pueden pagar cuotas en estado ${solicitud.estado}` });
  }

  const cuota = cuotas.cronograma.find((c) => c.numeroCuota === numeroCuota);
  if (!cuota) return res.status(404).json({ error: 'Cuota no encontrada' });
  if (cuota.pagada) return res.status(409).json({ error: 'La cuota ya fue pagada' });

  cuota.pagada = true;
  cuota.pagadaEn = new Date().toISOString();
  const saldoPendiente = Math.round((cuotas.saldoPendiente - cuota.monto) * 100) / 100;

  const cuotasActualizadas = dynamo.cuotasYPagos.update(solicitudId, {
    cronograma: cuotas.cronograma,
    saldoPendiente,
  });

  if (solicitud.estado === 'EQUIPO_ENTREGADO') {
    dynamo.solicitudes.update(solicitudId, { estado: 'EN_CURSO' });
  }

  await eventBridge.publish('CuotaPagada', { solicitudId, numeroCuota, saldoPendiente, email: solicitud.email });

  res.json(cuotasActualizadas);
}

module.exports = { procesarPagoCuota };
