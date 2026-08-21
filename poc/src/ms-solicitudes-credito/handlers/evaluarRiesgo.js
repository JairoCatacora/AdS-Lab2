const dynamo = require('../../storage/dynamo.mock');
const eventBridge = require('../../eventbus/eventBridge.mock');

// Simula el scoring/motor de reglas: calcula la cuota mensual (amortización francesa).
function calcularCuotaMensual(costo, plazoMeses, tasaAnual = 0.18) {
  const tasaMensual = tasaAnual / 12;
  if (tasaMensual === 0) return Math.round((costo / plazoMeses) * 100) / 100;
  const cuota = (costo * tasaMensual) / (1 - Math.pow(1 + tasaMensual, -plazoMeses));
  return Math.round(cuota * 100) / 100;
}

// Lambda: EvaluarRiesgoCrediticio -> POST /evaluaciones/aprobar
async function evaluarRiesgo(req, res) {
  const { solicitudId, decision, tasaAnual } = req.body;

  const solicitud = dynamo.solicitudes.get(solicitudId);
  if (!solicitud) return res.status(404).json({ error: 'Solicitud no encontrada' });
  if (solicitud.estado !== 'EN_EVALUACION') {
    return res.status(409).json({ error: `La solicitud ya está en estado ${solicitud.estado}` });
  }

  if (decision === 'RECHAZADO') {
    const actualizada = dynamo.solicitudes.update(solicitudId, { estado: 'RECHAZADO' });
    return res.json(actualizada);
  }

  const cuotaMensual = calcularCuotaMensual(solicitud.maquinaria.costo, solicitud.plazoMeses, tasaAnual);
  const cronograma = Array.from({ length: solicitud.plazoMeses }, (_, i) => ({
    numeroCuota: i + 1,
    monto: cuotaMensual,
    pagada: false,
  }));

  dynamo.cuotasYPagos.put({
    solicitudId,
    cronograma,
    saldoPendiente: Math.round(cuotaMensual * solicitud.plazoMeses * 100) / 100,
    valorResidual: Math.round(solicitud.maquinaria.costo * 0.1 * 100) / 100,
    titularidadTransferida: false,
  });

  dynamo.solicitudes.update(solicitudId, { estado: 'APROBADO', cuotaMensual });

  // Publica el evento que dispara, en cascada, la generación de la Orden de Compra
  // (MS-Contratos y Adquisición) y la notificación al cliente (MS-Notificaciones).
  await eventBridge.publish('FinanciamientoAprobado', {
    solicitudId,
    email: solicitud.email,
    cuotaMensual,
    proveedorId: solicitud.maquinaria.proveedorId,
    montoCompra: solicitud.maquinaria.costo,
  });

  // Se relee de "DynamoDB" porque el evento anterior ya pudo haber avanzado el estado
  // (ej. a ORDEN_EMITIDA) antes de responder al cliente.
  const solicitudFinal = dynamo.solicitudes.get(solicitudId);
  res.json(solicitudFinal);
}

module.exports = { evaluarRiesgo, calcularCuotaMensual };
