const dynamo = require('../storage/dynamo.mock');
const ses = require('../storage/ses.mock');

// Simula el EventBridge Scheduler (cron mensual de cobro). En el POC se dispara
// manualmente vía POST /admin/cron/cobro-cuotas en vez de esperar el cronjob real.
async function ejecutarCronCobro() {
  const solicitudesActivas = dynamo.solicitudes.all().filter((s) => s.estado === 'EN_CURSO');
  const recordatorios = [];

  for (const solicitud of solicitudesActivas) {
    const cuotas = dynamo.cuotasYPagos.get(solicitud.id);
    const proximaCuota = cuotas?.cronograma.find((c) => !c.pagada);
    if (proximaCuota) {
      ses.sendEmail({
        to: solicitud.email || 'cliente@example.com',
        subject: `Recordatorio: cuota ${proximaCuota.numeroCuota} pendiente`,
        body: `Tu cuota ${proximaCuota.numeroCuota} de S/ ${proximaCuota.monto} está pendiente de pago.`,
      });
      recordatorios.push({ solicitudId: solicitud.id, cuota: proximaCuota.numeroCuota });
    }
  }

  return {
    ejecutadoEn: new Date().toISOString(),
    recordatoriosEnviados: recordatorios.length,
    detalle: recordatorios,
  };
}

module.exports = { ejecutarCronCobro };
