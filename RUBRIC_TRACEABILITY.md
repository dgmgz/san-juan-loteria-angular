# Matriz de trazabilidad de la rúbrica

No se asigna una calificación automática de 10. La matriz muestra evidencias y carencias reales del paquete.

| Criterio | Evidencias implementadas | Ficheros/pantallas principales | Pruebas/evidencia | Estado y carencias |
|---|---|---|---|---|
| **C1. Desarrollo de las secciones del tutorial (3 puntos)** | 20 capítulos progresivos que cubren justificación, instalación, Hello World, utilización, funcionamiento, testing, despliegue y conclusiones. Incluyen objetivos, prerrequisitos, explicación conceptual, aplicación al proyecto, código, profundización, comprobación, errores y referencias. | `src/assets/data/tutorial/lessons.json`, `features/tutorial/lesson.component.ts`, `tutorial-index.component.ts` | Revisión estructural del JSON: 20 lecciones y más de 5.000 palabras de cuerpo educativo. Navegación no verificada por falta de build. | **Alto en contenido**, pero requiere validación real en navegador y revisión humana de estilo/precisión. |
| **C2. Aplicación de ejemplo (2 puntos)** | Gestión de campaña, vendedores, series, asignaciones, ventas, devoluciones, reasignaciones, portal, historial, persistencia y reinicio. | `features/*`, `core/services/lottery-engine.ts`, `lottery-store.service.ts` | Suite Vitest preparada para reglas críticas. No ejecutada por dependencias ausentes. | **Funcional en diseño/código**, pendiente de verificación ejecutable. |
| **C3. Alcance del tutorial (2 puntos)** | Cubre framework, lenguajes, prerrequisitos, instalación, ejecución, compilación, arquitectura, componentes, servicios, Signals, Router, formularios, JSON, persistencia, accesibilidad, testing, despliegue y comparación final. | Capítulos 1–20 del tutorial | Índice cargado desde JSON. Demos 1–10 implementadas en código. | **Amplio**, aunque algunos temas avanzados deben reforzarse tras probar la aplicación. |
| **C4. Claridad de pasos y explicaciones (2 puntos)** | Progresión inicial → intermedio → avanzado. Ejemplos relacionados con el caso San Juan. Comandos concretos. Enlaces contextuales desde pantallas. Breadcrumbs, índice, anterior/siguiente, buscador y progreso. | `lessons.json`, `lesson.component.ts`, enlaces “¿Cómo funciona en Angular?” | Inspección de contenido. Pendiente verificación manual de todos los enlaces y botones. | **Buena base**, pendiente de revisión en ejecución. |
| **C5. Documentación (1 punto)** | README, arquitectura, requisitos, trazabilidad, informe de pruebas, despliegue, uso de IA, incidencias, changelog, handover, estado JSON y memoria académica. | Raíz y `docs/academic/memoria-academica.md` | Documentos incluidos en ZIP. | **Completo como borrador**, con limitaciones honestas. Falta memoria PDF/DOCX y validación personal del estudiante. |

## Trazabilidad funcional resumida

| Requisito | Pantalla/lección | Componente/servicio | Prueba prevista |
|---|---|---|---|
| Indicadores dinámicos | Dashboard y capítulo Signals | `LotteryStoreService.metrics`, `calculateCampaignMetrics` | Cálculo de importes/porcentajes |
| Alta validada de vendedor | Vendedores y capítulo formularios | `SellersComponent`, Reactive Forms | Validación y creación manual |
| Asignación | Series | `assignTickets` | Asignación correcta y doble asignación |
| Venta/reversión | Ventas, portal | `sellTicket`, `reverseSale` | Venta, bloqueo y reversión |
| Devolución/reasignación | Devoluciones | `returnTicket`, `reassignTicket` | Devolución, trazabilidad y bloqueo vendido |
| Persistencia | Toda la aplicación y capítulo LocalStorage | `effect`, `readPersistedState` | Serialización/deserialización y validación |
| Tutorial navegable | Tutorial | `TutorialService`, `LessonComponent` | Revisión manual pendiente |

## Carencias que impiden autocalificar el máximo

1. No existe `package-lock.json` verificado.
2. No se ha podido compilar la aplicación.
3. No se han ejecutado pruebas.
4. No hay capturas reales.
5. No se han verificado rutas, responsive ni accesibilidad en navegador.
6. La memoria requiere personalización y validación del estudiante.
7. El despliegue sigue pendiente por instrucción expresa.
