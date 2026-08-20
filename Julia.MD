# Perfil de Usuario: Julia (Analista de Credito y Riesgo en Lea$e)

## Informacion General
- Nombre: Julia Ramos
- Cargo: Analista Senior de Riesgo Crediticio y Operaciones
- Empresa: Lea$e Company
- Sector: Arrendamiento Financiero

## Perfil y Contexto
Se encarga de analizar la salud financiera de las empresas solicitantes, calcular el scoring crediticio, validar que la maquinaria tenga valor de reventa adecuado y autorizar las operaciones de leasing. Busca minimizar la tasa de morosidad de la cartera manteniendo un tiempo de respuesta (SLA) inferior a 24 horas.

## Pain Points
- Análisis manual de riesgo: Pérdida de tiempo consultando manualmente en múltiples plataformas (SUNAT, Burós de crédito, Infocorp).
- Falta de trazabilidad de pagos: Ineficiencia para identificar qué clientes están al día y cuáles tienen cuotas vencidas.
- Dificultad en el cierre contractual: Procesos complejos para emitir las cartas de transferencia de propiedad al finalizar el arrendamiento.

## Necesidades e Historia de Usuario
Disponer de un motor automatizado de evaluación de riesgo y un tablero de control unificado, para tomar decisiones de aprobación de crédito en minutos, monitorear el recaudo de cuotas y gestionar la transferencia de titularidad al vencer el contrato.

## Flujo de Interacción con Lea$e
- Evaluación de Solicitudes: Revisa las solicitudes entrantes en la Workstation de Analista con el scoring precalculado automáticamente por el servicio de evaluación.
- Aprobación o Rechazo: Aprueba la solicitud o ajusta la tasa/cuota inicial de acuerdo con el perfil del cliente.
- Monitoreo de Cartera: Monitorea los eventos de pagos de cuotas ejecutados por el motor de cobranza programado (EventBridge Scheduler).
- Transferencia de Titularidad: Valida el pago del valor residual (opción de adquisición) y autoriza la emisión de la constancia de transferencia legal del activo.

## Criterios de Aceptacion del Usuario
- Puede ver el historial crediticio simulado, RUC y detalles financieros del cliente en una sola vista.
- Al aprobar el financiamiento, el sistema publica automáticamente el evento FinanciamientoAprobado en EventBridge.
- El sistema rastrea de forma transparente el cumplimiento de las cuotas y habilita la opción de adquisición solo cuando el saldo adeudado es cero.