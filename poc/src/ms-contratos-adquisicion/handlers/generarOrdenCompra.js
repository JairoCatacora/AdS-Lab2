const crypto = require('crypto');
const dynamo = require('../../storage/dynamo.mock');
const s3 = require('../../storage/s3.mock');
const eventBridge = require('../../eventbus/eventBridge.mock');

// Lambda: GenerarOrdenCompra -> se dispara sola al escuchar 'FinanciamientoAprobado'
// en el bus (no es un endpoint REST, es un subscriptor de EventBridge, tal como en el diagrama).
async function generarOrdenCompra(event) {
  const { solicitudId, proveedorId, montoCompra, email } = event.detail;

  const orden = {
    id: crypto.randomUUID(),
    solicitudId,
    proveedorId,
    monto: montoCompra,
    emitidaEn: new Date().toISOString(),
  };

  const s3Ref = s3.putObject('ordenes-compra', orden.id, orden);

  dynamo.solicitudes.update(solicitudId, {
    estado: 'ORDEN_EMITIDA',
    ordenCompraId: orden.id,
    ordenCompraS3: s3Ref.url,
  });

  await eventBridge.publish('OrdenCompraEmitida', { solicitudId, ordenId: orden.id, proveedorId, email });
}

module.exports = { generarOrdenCompra };
