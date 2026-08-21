const { createApp } = require('../src/app');

const PORT = 4500;
const BASE_URL = `http://localhost:${PORT}`;

function log(step, data) {
  console.log(`\n=== ${step} ===`);
  console.log(JSON.stringify(data, null, 2));
}

async function call(method, path, body, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`${method} ${path} -> ${res.status}: ${JSON.stringify(data)}`);
  }
  return data;
}

async function run() {
  const app = createApp();
  const server = app.listen(PORT);

  try {
    // 1. Login / Autenticación (Empresa Solicitante - Pedro)
    const { token } = await call('POST', '/auth/login', { ruc: '20123456789', rolUsuario: 'CLIENTE' });
    log('1. Login / Autenticación', { token: `${token.slice(0, 24)}...` });

    // 2. Solicitud de Financiamiento (Empresa -> Lea$e)
    const solicitud = await call(
      'POST',
      '/solicitudes',
      {
        ruc: '20123456789',
        empresaNombre: 'Constructora Los Andes S.A.C.',
        email: 'pedro@losandes.pe',
        maquinaria: { descripcion: 'Excavadora CAT 320', proveedorId: 'PROV-FERREYROS', costo: 120000 },
        plazoMeses: 6,
      },
      token,
    );
    log('2. POST /solicitudes', solicitud);

    // 3. Evaluación de Riesgo (Julia aprueba) -> dispara en cascada:
    //    Lambda GenerarOrdenCompra (evento FinanciamientoAprobado) y notificación por correo.
    const aprobada = await call('POST', '/evaluaciones/aprobar', { solicitudId: solicitud.id, decision: 'APROBADO' }, token);
    log('3. POST /evaluaciones/aprobar (dispara Orden de Compra automáticamente)', aprobada);

    // 5. Entrega de Maquinaria (Proveedor -> Empresa, Carlos sube Acta y Factura)
    const entregada = await call(
      'POST',
      '/entregas/confirmar',
      {
        solicitudId: solicitud.id,
        actaTexto: 'Acta de entrega firmada por ambas partes.',
        facturaTexto: 'Factura E001-000123 por S/ 120,000.00',
      },
      token,
    );
    log('5. POST /entregas/confirmar', entregada);

    // 8. Pago de Cuotas (Empresa -> Lea$e), hasta saldar el cronograma
    let ultimoPago;
    for (let numeroCuota = 1; numeroCuota <= solicitud.plazoMeses; numeroCuota++) {
      ultimoPago = await call('POST', '/pagos/cuota', { solicitudId: solicitud.id, numeroCuota }, token);
    }
    log('8. POST /pagos/cuota (todas las cuotas pagadas)', ultimoPago);

    // 9-10. Opción de Adquisición: valida saldo 0 y transfiere titularidad
    const finalizada = await call('POST', '/adquisicion/ejecutar', { solicitudId: solicitud.id }, token);
    log('9. POST /adquisicion/ejecutar (transferencia de titularidad)', finalizada);

    // Estado final + auditoría del EventBridge
    const estadoFinal = await call('GET', `/solicitudes/${solicitud.id}`, null, token);
    log('Estado final de la solicitud', estadoFinal);

    const eventos = await call('GET', '/admin/eventos', null, token);
    log(`Auditoría del EventBridge (${eventos.length} eventos publicados en 'lease-events')`, eventos.map((e) => e.eventName));

    console.log('\n✅ Happy Path ejecutado exitosamente de punta a punta.');
  } finally {
    server.close();
  }
}

run().catch((err) => {
  console.error('\n❌ Error ejecutando el Happy Path:', err.message);
  process.exitCode = 1;
});
