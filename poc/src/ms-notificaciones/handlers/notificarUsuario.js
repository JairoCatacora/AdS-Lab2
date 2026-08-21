const ses = require('../../storage/ses.mock');

// Plantillas de correo por cada evento de negocio del bus 'lease-events'.
const EMAIL_TEMPLATES = {
  SolicitudCreada: (d) => ({
    subject: 'Solicitud de leasing recibida',
    body: `Tu solicitud ${d.solicitudId} fue registrada y está en evaluación.`,
  }),
  FinanciamientoAprobado: (d) => ({
    subject: '¡Financiamiento aprobado!',
    body: `Tu solicitud ${d.solicitudId} fue aprobada. Cuota mensual: S/ ${d.cuotaMensual}.`,
  }),
  OrdenCompraEmitida: (d) => ({
    subject: 'Orden de compra emitida',
    body: `Se emitió la orden de compra ${d.ordenId} al proveedor.`,
  }),
  EquipoEntregado: (d) => ({
    subject: 'Equipo entregado',
    body: `El equipo de la solicitud ${d.solicitudId} fue entregado y confirmado.`,
  }),
  CuotaPagada: (d) => ({
    subject: 'Cuota registrada',
    body: `Se registró tu pago de la cuota ${d.numeroCuota}. Saldo pendiente: S/ ${d.saldoPendiente}.`,
  }),
  PropiedadTransferida: (d) => ({
    subject: 'Titularidad transferida',
    body: `La propiedad de la maquinaria de la solicitud ${d.solicitudId} fue transferida a tu empresa.`,
  }),
};

// Lambda: NotificarUsuario -> se dispara vía la cola SQS 'lease-notifications-queue'.
function notificar(message) {
  const template = EMAIL_TEMPLATES[message.eventName];
  if (!template) return; // evento sin plantilla de notificación asociada

  const { subject, body } = template(message.detail);
  ses.sendEmail({ to: message.detail.email || 'cliente@example.com', subject, body });
}

module.exports = { notificar };
