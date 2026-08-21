const dynamo = require('../../storage/dynamo.mock');
const s3 = require('../../storage/s3.mock');
const eventBridge = require('../../eventbus/eventBridge.mock');

// Handler: ConfirmarEntrega -> POST /entregas/confirmar (Carlos sube Acta + Factura)
async function confirmarEntrega(req, res) {
  const { solicitudId, actaTexto, facturaTexto } = req.body;

  const solicitud = dynamo.solicitudes.get(solicitudId);
  if (!solicitud) return res.status(404).json({ error: 'Solicitud no encontrada' });
  if (solicitud.estado !== 'ORDEN_EMITIDA') {
    return res.status(409).json({ error: `No se puede confirmar entrega en estado ${solicitud.estado}` });
  }

  const actaRef = s3.putObject('actas-entrega', solicitudId, { actaTexto, firmadaEn: new Date().toISOString() });
  const facturaRef = s3.putObject('facturas', solicitudId, { facturaTexto });

  const actualizada = dynamo.solicitudes.update(solicitudId, {
    estado: 'EQUIPO_ENTREGADO',
    actaS3: actaRef.url,
    facturaS3: facturaRef.url,
  });

  // 6. Desencadena evento 'EquipoEntregado'
  await eventBridge.publish('EquipoEntregado', { solicitudId, email: solicitud.email });

  res.json(actualizada);
}

module.exports = { confirmarEntrega };
