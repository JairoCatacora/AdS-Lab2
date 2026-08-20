# EVAL — Lea$e (SPEC + Personas vs. Enunciado)

## Objetivo del EVAL
Validar, con criterios verificables (no opiniones), que **Spec.MD** y las tres personas (**Pedro.MD**, **Carlos.MD**, **Julia.MD**) cumplen lo pedido en el enunciado del Caso de Estudio #2 ("Lea$e"): estructura del SPEC TEMPLATE, Happy Path de 6 pasos, ecosistema Cliente/Proveedor/Analista, y trazabilidad entre pain points y necesidades de usuario.

Meta del curso: resultado positivo, aproximado a **8/10**.

---

## 1. Checklist estructural del SPEC TEMPLATE

| Sección requerida (enunciado) | ¿Presente en Spec.MD? | Observación |
|---|---|---|
| Resumen | ✅ | Completo, define Lea$e y su propuesta de valor (líneas 3-4). |
| Problema | ✅ | Lista 4 pain points de mercado (líneas 8-13). |
| Objetivo | ✅ | Incluye metas medibles (SLA < 24h) (líneas 16-22). |
| Fuera del objetivo (out of scope) | ✅ | 4 exclusiones claras (líneas 24-28). |
| Conceptos clave de producto | ⚠️ | Definido dos veces con distinto nivel de detalle (línea 31 vs. líneas 71-90) — ver hallazgo H1. |
| Usuarios y sus necesidades (Pedro/Carlos/Julia) | ✅ | Los 3 archivos existen, están enlazados y siguen el mismo formato. |
| Decisiones claves de producto | ✅ | 5 decisiones de arquitectura serverless/event-driven (líneas 130-140). |
| Experiencia de usuario esperada | ✅ | 3 portales, uno por persona (Cliente, Proveedor, Analista) (líneas 142-148). |
| Flujos principales | ✅ | Diagrama + narrativa (líneas 150-168). |
| Alcance por etapas | ✅ | 3 etapas: POC, Integración Externa, Telemetría/IoT (líneas 170-188). |
| Criterios de aceptación | ✅ | 4 criterios verificables (líneas 190-196). |

**Score parcial: 9/10** — todas las secciones existen y tienen contenido sustantivo; se descuenta un punto por duplicación de contenido (ver H1).

---

## 2. Happy Path: enunciado vs. Spec.MD

| # | Paso (enunciado, diagrama PDF) | ¿Está en Spec.MD? |
|---|---|---|
| 1 | Empresa → Proveedor: Solicitar maquinaria | ✅ (línea 76) |
| 2 | Empresa → Lease Company: Solicitar financiamiento | ✅ (línea 78) |
| 3 | Lease Company → Proveedor: Compra el equipo | ✅ (línea 80) |
| 4 | Proveedor → Empresa: Se entrega el equipo | ✅ (línea 82) |
| 5 | Empresa → Lease Company: Paga cuotas | ✅ (línea 84) |
| 6 | Empresa → Lease Company: Pago total / opción de adquisición | ✅ (línea 86) |

**Hallazgo H2 (inconsistencia menor):** el Spec titula esto "Flujo Feliz de 6 Pasos" (línea 74), pero el diagrama de "Flujos principales" (líneas 150-168) enumera un **7mo paso** ("Transfiere Titularidad") como evento separado del pago de la opción de adquisición. No es un error de fondo — es coherente con el negocio (primero se paga, luego se transfiere la propiedad) — pero el conteo "6 pasos" debería actualizarse a 7, o aclararse que el paso 7 es una consecuencia automática del paso 6, no un paso adicional del usuario.

**Score parcial: 8/10**

---

## 3. Cobertura de Pain Points por persona

| Pain point (Problema, Spec.MD líneas 8-13) | Persona que lo direcciona | ¿Cubierto? |
|---|---|---|
| Descalce de flujos de caja | Pedro.MD (líneas 15, 19) | ✅ |
| Altos costos de capital (CapEx) | Pedro.MD (línea 19) | ✅ |
| Aprobaciones lentas e inflexibles | Pedro.MD (línea 21) + Julia.MD (SLA < 24h, línea 15) | ✅ |
| Desconexión con Proveedores | Carlos.MD (líneas 19, 23) | ✅ |

Los 4 pain points del problema tienen al menos una persona que los sufre y una necesidad/historia de usuario que los resuelve. Julia.MD además cierra el ecosistema mencionado en el Objetivo ("Integrar a Clientes, Proveedores y Analistas de Crédito", línea 20).

**Score parcial: 10/10**

---

## 4. Calidad y consistencia de las personas

| Criterio | Pedro.MD | Carlos.MD | Julia.MD |
|---|---|---|---|
| Perfil + info general | ✅ | ✅ | ✅ |
| Pain points explícitos | ✅ (4) | ✅ (3) | ✅ (3) |
| Historia de usuario formato "Como... quiero... para..." | ✅ | ✅ | ✅ |
| Flujo de interacción con Lea$e (pasos numerados) | ✅ (4 pasos) | ✅ (4 pasos) | ✅ (4 pasos) |
| Criterios de aceptación propios | ✅ (3) | ✅ (3) | ✅ (3) |
| Alineado a un rol del Happy Path | Cliente (pasos 2,5,6) | Proveedor (pasos 1,3,4) | Analista (paso 2 interno) |

Las tres personas usan exactamente la misma plantilla, lo cual facilita compararlas y da consistencia al documento. No hay huecos de formato entre ellas.

**Score parcial: 9/10** (se descuenta un punto porque ninguna persona valida explícitamente el criterio de aceptación técnico "< 200ms" del Spec ni el rol de auditoría/DLQ — son criterios de sistema, no de usuario, así que es un gap menor y opcional).

---

## 5. Decisiones de arquitectura vs. necesidades de las personas

| Decisión (Spec.MD líneas 130-140) | Necesidad de persona que resuelve |
|---|---|
| Serverless AWS (API Gateway + Lambda + DynamoDB) | Objetivo de SLA < 24h (Pedro, Julia) |
| EventBridge (lease-events) | Trazabilidad de estado que pide Pedro (línea 102) |
| Fan-Out SQS + SES + DLQ | Notificaciones automáticas que pide Pedro (línea 49 en Pedro.MD) |
| EventBridge Scheduler (cuotas/cobranza) | Motor de cobranza automatizado que pide Julia (línea 128 en Julia.MD) |
| S3 con URLs pre-firmadas | Carga digital de documentos que piden Pedro y Carlos |

Cada decisión de arquitectura tiene trazabilidad directa a una necesidad de usuario documentada. Buena señal de que el diseño no es especulativo.

**Score parcial: 9/10**

---

## 6. Consistencia interna del documento (formato)

**Hallazgo H1 (duplicación estructural):** Spec.MD contiene dos versiones superpuestas:
- Líneas 1-55: un borrador/outline con secciones **vacías** (Usuarios y sus necesidades solo referencia los 3 archivos sin contenido, Decisiones/Experiencia/Flujos/Alcance/Criterios están en blanco).
- Líneas 56-198: el contenido completo real, bajo el encabezado "SPEC TEMPLATE: Arquitectura y Especificación de Producto - Lea$e", que repite todos los títulos y sí los desarrolla.

Esto no afecta el contenido (todo lo pedido está presente), pero un lector que se detenga en la línea 55 creería que el documento está incompleto. **Recomendación:** eliminar el borrador (líneas 1-55) y dejar solo la versión desarrollada, o fusionar ambos en un único flujo sin repetir encabezados.

**Score parcial: 6/10**

---

## Score Final

| Categoría | Peso | Score | Ponderado |
|---|---|---|---|
| Estructura del SPEC TEMPLATE | 20% | 9 | 1.8 |
| Happy Path (enunciado vs spec) | 20% | 8 | 1.6 |
| Cobertura de pain points por persona | 20% | 10 | 2.0 |
| Calidad/consistencia de personas | 15% | 9 | 1.35 |
| Trazabilidad decisiones ↔ necesidades | 15% | 9 | 1.35 |
| Consistencia interna del documento | 10% | 6 | 0.6 |

## **Resultado global: 8.7 / 10 ✅**

Cumple el umbral de "resultados positivos o aproximados a 8/10" pedido en Entregables del enunciado.

---

## Recomendaciones antes de pasar al POC

1. **(Prioridad alta)** Eliminar la duplicación de Spec.MD (H1): quedarse con una sola versión de cada sección.
2. **(Prioridad media)** Resolver la inconsistencia "6 pasos" vs. 7 flechas en el diagrama (H2): aclarar si la transferencia de titularidad es el paso 6 o un paso 7 derivado.
3. **(Prioridad baja)** Agregar en "Conceptos clave de producto" una única definición consolidada (fusionar línea 31 con líneas 71-90).
4. **(Opcional)** Si el POC va a medir el criterio "< 200ms", considerar agregar ese dato como parte de los criterios de aceptación de al menos una persona (Julia, por el dashboard de aprobación).
