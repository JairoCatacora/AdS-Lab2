# Perfil de Usuario: Pedro (Empresa Cliente / Solicitante)

## Informacion General
- Nombre: Pedro Espinoza
- Cargo: Gerente de Operaciones y Finanzas
- Empresa: Constructora S.A
- Sector: Construcción e Infraestructura en Perú

## Perfil y Contexto
Administra los presupuestos de maquinaria para proyectos de licitación pública y privada. Su empresa suele ganar licitaciones con plazos de ejecución de 12 a 36 meses. El problema principal es que los contratos de obra le pagan contra valorizaciones mensuales o al finalizar hitos, pero necesita desplegar excavadoras, volquetes y cargadores frontales desde el inicio.

## Pain Points
- Falta de Liquidez: Comprar la maquinaria al contado agotaría el capital de trabajo necesario para la nómina y los insumos del proyecto.
- Evaluaciones bancarias lentas: Los bancos tradicionales demoran entre 3 y 6 semanas en procesar una solicitud de leasing, haciendo que pierda los plazos contractuales de la obra.
- Falta de visibilidad: No sabe en qué etapa está su evaluación de crédito o cuándo se despachará la máquina a la obra.
- Trámites presenciales complejos: Pérdida de tiempo en firmas notariales e intercambio físico de documentos de evaluación.

## Necesidades e Historia de Usuario
Solicitar financiamiento digital de maquinaria pesada ingresando el RUC de mi empresa y la cotización del proveedor, para obtener una aprobación de leasing en menos de 24 horas y desplegar los equipos a la obra a tiempo sin congelar mi capital de trabajo.

## Flujo de Interacción con Lea$e
- Autenticación: Inicia sesión en el Portal Web de Lea$e mediante Amazon Cognito.
- Solicitud de Leasing: Ingresa el RUC de la empresa, sube la cotización de la maquinaria emitida por el proveedor y especifica el plazo deseado.
- Firma y Confirmación: Recibe notificación de aprobación, revisa la tabla de amortización de cuotas y acepta el contrato.
- Pago y Control: Paga las cuotas mensuales a través del portal y, al completar el contrato, ejerce la opción de adquisición para recibir la transferencia legal de la máquina.

## Criterios de Aceptacion del Usuario
- La plataforma le permite adjuntar documentos en PDF/imágenes mediante URLs pre-firmadas en S3 de forma rápida y segura.
- Puede consultar el estado de su solicitud en tiempo real (En Evaluación, Aprobado, Orden emitida, Equipo Entregado y otros estados).
- Recibe notificaciones automáticas por correo electrónico (vía SES) con cada cambio de estado de su leasing.