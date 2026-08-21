# Lab 02

## Resumen

Lea$e es una plataforma nativa en la nube de leasing de maquinaria pesada y equipos, permite resolver la brecha de liquidez de pequeñas, medianas y grandes empresas (PYMES y Corporativas) al facilitarles la adquisición de maquinaria requerida para sus proyectos sin comprometer el capital de trabajo. Mediante una arquitectura orientada a eventos y microservicios serverless, Lea$e automatiza la evaluación crediticia, la emisión de las órdenes de compra a proveedores, el recaudo de las cuotas y la transferencia final de propiedad de los activos.

## Problema

En Perú, las empresas de sectores intensivos en capital (construcción, minería, agricultura, logística) enfrentan barreras financieras críticas:

- Descalce de flujos de caja: Los clientes pagan al finalizar los proyectos o por hitos, lo que impide a la empresa contratista comprar las máquinas al inicio.
- Altos costos de capital: La compra directa exige un desembolso inmediato elevado de liquidez.
- Aprobaciones lentas e inflexibles: El leasing bancario tradicional toma semanas debido al papeleo manual y la evaluación de riesgos no digitalizada.
- Desconexión con Proveedores: Los proveedores de maquinaria no disponen de una vía digital e integrada para cerrar ventas financiadas de manera inmediata.

## Objetivo

Diseñar e implementar una arquitectura de software desacoplada, escalable y basada en eventos que automatice el ciclo de vida completo del arrendamiento financiero:

- Reducir tiempos de evaluación: Disminuir el SLA de aprobación de crédito de semanas a menos de 24 horas.
- Conectar el ecosistema: Integrar a Clientes, Proveedores y Analistas de Crédito en la plataforma digital.
- Garantizar trazabilidad y cumplimiento: Asegurar el seguimiento de órdenes de compra, actas de entrega, cronogramas de pago y transferencia legal de titularidad.
- Desarrollar una POC: Implementar el Happy Path ejecutable que cubra las 6 etapas del leasing.

## Fuera del objetivo (out of scope)

- Logística de transporte físico, despacho y mantenimiento técnico de la maquinaria (responsabilidad directa del Proveedor).
- Suscripción directa y gestión de siniestros de pólizas de seguro (gestionado mediante aseguradoras asociadas).
- Subasta o reventa en mercado secundario de maquinaria recuperada por impago.
- Financiamiento B2C a personas naturales (foco exclusivo en personas jurídicas B2B).

## Conceptos clave de producto

- Leasing Financiero: Contrato mediante el cual Lea$e adquiere una máquina a un Proveedor para ceder su uso a una Empresa cliente a cambio del pago de cuotas periódicas.
- Happy Path de 6 Pasos:
  - Solicitud de Maquinaria: Empresa $\rightarrow$ Proveedor.
  - Solicitud de Financiamiento: Empresa $\rightarrow$ Lea$e$.
  - Compra de Maquinaria: Lea$e \rightarrow$ Proveedor.
  - Entrega de Maquinaria: Proveedor $\rightarrow$ Empresa.
  - Pago de Cuotas: Empresa $\rightarrow$ Lea$e$.
  - Opción de Adquisición: Empresa $\rightarrow$ Lea$e$ (Transferencia de propiedad).
  - Opción de Adquisición: Pago final pactado al terminar el contrato de cuotas que otorga la propiedad legal del activo al cliente.
- Arquitectura Orientada a Eventos: Cambio de estado del sistema comunicado de forma asíncrona mediante un bus de eventos.

## Usuarios y sus necesidades

- [Pedro.MD](Pedro.MD)
- [Carlos.MD](Carlos.MD)
- [Julia.MD](Julia.MD)

## Decisiones claves de producto

- Arquitectura Serverless en AWS: Uso de API Gateway, AWS Lambda y DynamoDB para reducir costos operativos, escalar automáticamente y pagar solo por uso.
- Desacoplamiento con Bus de Eventos: Implementación de AWS EventBridge (lease-events) para comunicar los microservicios de Solicitudes, Riesgo, Compras y Pagos.
- Resiliencia en Notificaciones: Patrón Fan-Out con AWS SQS y AWS SES, respaldado por una Cola de Mensajes Muertos (DLQ) para garantizar la entrega de correos institucionales.
- Motor de Facturación Programado: EventBridge Scheduler ejecutando cronjobs diarios/mensuales para la generación de cuotas y alertas de cobranza.
- Gestión Segura de Documentos: Uso de Amazon S3 con URLs pre-firmadas para la carga segura de facturas, contratos y actas de recepción de activos.

## Experiencia de usuario esperada

- Portal del Cliente: Aplicación web donde la empresa solicita el leasing, consulta su Scoring crediticio, acepta el contrato digitalmente y paga sus cuotas.
- Portal del Proveedor: Panel donde el vendedor recibe la orden de compra, confirma la entrega de la maquinaria y adjunta la evidencia física/digital.
- Workstation del Analista: Dashboard administrativo de aprobación de riesgos, monitoreo del portafolio y emisión de títulos de propiedad.

## Flujos principales

```mermaid
sequenceDiagram
    actor E as Empresa Cliente
    participant S as Sistema Lea$e
    actor P as Proveedor

    E->>S: 1. Solicita Financiamiento
    S->>S: 2. Evalúa Riesgo y Aprueba
    S->>P: 3. Emite Orden de Compra
    P->>E: 4. Entrega Maquinaria
    E->>S: 5. Paga Cuotas Periódicas
    E->>S: 6. Paga Opción de Adquisición
    S->>E: 7. Transfiere Titularidad
```

Solicitud y Evaluación: El Cliente ingresa RUC y detalles de la maquinaria. El motor de reglas de Lea$e aprueba las condiciones.

Adquisición y Despacho: Lea$e compra el equipo al Proveedor. El Proveedor entrega la máquina al Cliente y sube el Acta a S3.

Servicio y Cierre: El Cliente paga las cuotas mensuales. Al finalizar, paga la opción de adquisición y recibe la transferencia de propiedad.

## Alcance por etapas
- Etapa 1: MVP / POC (Alcance Actual)
  - Implementación completa del Happy Path ejecutable de 6 pasos.
  - Microservicios centrales: Solicitudes, Crédito, Compras, Pagos y Notificaciones.
  - Integración con EventBridge, DynamoDB, S3, SQS y SES con datos simulados de scoring.
- Etapa 2: Integración Externa
  - Conexión directa mediante APIs a SUNAT y Burós de Crédito (Equifax / Sentinel).
  - Firma digital de contratos con valor legal (Firma Perú / Onfido).
- Etapa 3: Telemetría e IoT - Integración de GPS e IoT en las máquinas para monitoreo de uso en tiempo real y bloqueo remoto preventiva ante morosidad.

## Criterios de aceptación
- Ejecución del Flujo Feliz: El sistema procesa exitosamente una solicitud desde el registro inicial, evaluación, generación de orden, confirmación de entrega, pago de cuota, hasta la transferencia de titularidad.
- Respuesta Eficiente de API: Las peticiones REST (API Gateway + Lambda) responden en $< 200\text{ ms}$.
- Tolerancia a Fallos: Los errores en notificaciones no detienen las transacciones financieras y se redirigen a la DLQ.
- Persistencia e Integridad: Todos los eventos quedan auditados en DynamoDB y publicados en el EventBus correspondiente.
