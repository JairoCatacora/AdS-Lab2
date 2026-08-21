# Lea$e POC

Skeleton local del Happy Path de 6-7 pasos descrito en [Spec.MD](../Spec.MD) y en [Diagrama.png](../Diagrama.png). No despliega a AWS: cada Lambda del diagrama es una función local, y EventBridge/DynamoDB/S3/SQS/SES están mockeados en memoria o en disco. El objetivo es probar la lógica y el flujo de eventos del Happy Path, no la infraestructura real.

## Mapeo diagrama -> código

| Diagrama.png | Código |
|---|---|
| Amazon Cognito (login, Token JWT) | `src/auth/cognito.mock.js` + `src/auth/authMiddleware.js` |
| Amazon EventBridge (bus `lease-events`) | `src/eventbus/eventBridge.mock.js` (pub/sub en memoria) |
| DynamoDB (Solicitudes / CuotasYPagos) | `src/storage/dynamo.mock.js` (Maps en memoria) |
| Amazon S3 (Contratos, Actas, Facturas) | `src/storage/s3.mock.js` (escribe JSON en `storage/s3/`) |
| SQS `lease-notifications-queue` + DLQ | `src/storage/sqs.mock.js` |
| Amazon SES | `src/storage/ses.mock.js` (imprime el correo en consola) |
| EventBridge Scheduler (cron cobro) | `src/scheduler/cronCobroCuotas.js`, disparado manualmente vía `POST /admin/cron/cobro-cuotas` |
| Lambda CrearSolicitudLeasing | `src/ms-solicitudes-credito/handlers/crearSolicitud.js` |
| Lambda EvaluarRiesgoCrediticio | `src/ms-solicitudes-credito/handlers/evaluarRiesgo.js` |
| Lambda GenerarOrdenCompra | `src/ms-contratos-adquisicion/handlers/generarOrdenCompra.js` (subscriptor del evento `FinanciamientoAprobado`, no es endpoint REST) |
| Lambda ProcesarPagoCuota | `src/ms-pagos-opciones/handlers/procesarPagoCuota.js` |
| Lambda EjecutarOpcionAdquisicion | `src/ms-pagos-opciones/handlers/ejecutarOpcionAdquisicion.js` |
| Lambda NotificarUsuario | `src/ms-notificaciones/handlers/notificarUsuario.js` (fan-out vía SQS mock) |

## Endpoints

Todos menos `/auth/login` y `/health` requieren `Authorization: Bearer <token>` (obtenido en el login).

| Método | Ruta | Paso del Happy Path |
|---|---|---|
| POST | `/auth/login` | 1. Login / Autenticación |
| POST | `/solicitudes` | 2. Solicitud de Financiamiento |
| GET | `/solicitudes/:id` | Consulta de estado (necesidad de Pedro.MD) |
| POST | `/evaluaciones/aprobar` | 3. Evaluación de Riesgo (dispara 4 en cascada) |
| POST | `/entregas/confirmar` | 5. Entrega de Maquinaria |
| POST | `/pagos/cuota` | 8. Pago de Cuotas |
| POST | `/adquisicion/ejecutar` | 9-10. Opción de Adquisición / Transferencia |
| POST | `/admin/cron/cobro-cuotas` | 7. Cron de cobro (manual) |
| GET | `/admin/eventos` | Auditoría del bus `lease-events` |
| GET | `/admin/dlq` | Notificaciones fallidas |

## Cómo correrlo

```bash
npm install

# Opción A: levanta el servidor y pega los requests con curl/Postman
npm start

# Opción B (recomendado para revisar rápido): ejecuta todo el Happy Path
# de punta a punta en un solo comando, sin necesidad de un servidor aparte
npm run demo
```

`npm run demo` levanta su propia instancia en el puerto 4500, corre las 9 llamadas del Happy Path en secuencia (login -> solicitud -> aprobación -> orden de compra automática -> entrega -> 6 cuotas -> opción de adquisición) y al final imprime la auditoría completa de eventos publicados en el bus.
