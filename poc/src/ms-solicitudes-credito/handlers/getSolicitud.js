const dynamo = require('../../storage/dynamo.mock');

// Consulta de estado en tiempo real (necesidad de Pedro.MD). No está en el diagrama
// original pero es requerida por el criterio de aceptación de Pedro.
function getSolicitud(req, res) {
  const solicitud = dynamo.solicitudes.get(req.params.id);
  if (!solicitud) return res.status(404).json({ error: 'Solicitud no encontrada' });

  const cuotasYPagos = dynamo.cuotasYPagos.get(req.params.id) || null;
  res.json({ ...solicitud, cuotasYPagos });
}

module.exports = { getSolicitud };
