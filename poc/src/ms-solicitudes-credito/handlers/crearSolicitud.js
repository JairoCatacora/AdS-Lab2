const crypto = require('crypto');
const dynamo = require('../../storage/dynamo.mock');
const eventBridge = require('../../eventbus/eventBridge.mock');

// Lambda: CrearSolicitudLeasing -> POST /solicitudes
async function crearSolicitud(req, res) {
  const { ruc, empresaNombre, email, maquinaria, plazoMeses } = req.body;

  if (!ruc || !maquinaria || !maquinaria.costo || !plazoMeses) {
    return res.status(400).json({ error: 'ruc, maquinaria.costo y plazoMeses son requeridos' });
  }

  const solicitud = {
    id: crypto.randomUUID(),
    ruc,
    empresaNombre,
    email,
    maquinaria,
    plazoMeses,
    estado: 'EN_EVALUACION',
    creadoEn: new Date().toISOString(),
  };

  dynamo.solicitudes.put(solicitud);

  await eventBridge.publish('SolicitudCreada', { solicitudId: solicitud.id, ruc, email });

  res.status(201).json(solicitud);
}

module.exports = { crearSolicitud };
