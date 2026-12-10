# Requisitos del proyecto

## Requisitos funcionales implementados en código fuente

| ID | Requisito | Estado en el paquete |
|---|---|---|
| RF-01 | Presentar inicio, contexto, campaña y accesos a gestión/tutorial | Implementado en código |
| RF-02 | Mostrar dashboard con contadores, importes, porcentaje, vendedores y progreso | Implementado en código |
| RF-03 | Consultar y editar parámetros permitidos de campaña | Implementado en código |
| RF-04 | Listar, buscar, filtrar, ordenar, crear, editar, activar/desactivar vendedores ficticios | Implementado en código |
| RF-05 | Consultar series y sus diez fracciones | Implementado en código |
| RF-06 | Filtrar series/décimos por vendedor, estado y número de serie | Implementado en código |
| RF-07 | Seleccionar y asignar décimos disponibles, sin asignar o devueltos | Implementado en código |
| RF-08 | Marcar décimos asignados como vendidos | Implementado en código |
| RF-09 | Revertir ventas simuladas | Implementado en código |
| RF-10 | Devolver décimos no vendidos conservando trazabilidad | Implementado en código |
| RF-11 | Reasignar décimos disponibles o devueltos | Implementado en código |
| RF-12 | Mostrar portal simplificado de vendedor sin autenticación | Implementado en código |
| RF-13 | Mostrar historial filtrable de operaciones | Implementado en código |
| RF-14 | Persistir cambios en LocalStorage | Implementado en código |
| RF-15 | Reiniciar datos de demostración tras confirmación | Implementado en código |
| RF-16 | Mantener tutorial navegable con 20 capítulos | Implementado en código y datos JSON |
| RF-17 | Incluir demostraciones interactivas de binding, eventos, flujo, componentes, comunicación, Signals, formularios, routing, JSON y persistencia | Implementado en código |
| RF-18 | Seguir progreso del tutorial en LocalStorage | Implementado en código |

## Reglas de negocio implementadas en el motor

1. Cada serie contiene exactamente 10 décimos.
2. Cada décimo pertenece a una única serie.
3. Los identificadores generados son únicos.
4. Un décimo no puede asignarse simultáneamente a varios vendedores.
5. Un décimo vendido debe estar previamente asignado.
6. Un décimo vendido no puede reasignarse sin reversión.
7. La devolución conserva trazabilidad mediante operaciones y campos temporales.
8. Un décimo devuelto puede reasignarse.
9. Las ventas actualizan indicadores derivados automáticamente.
10. Los importes se calculan desde tickets y campaña.
11. Las operaciones inválidas devuelven resultado negativo y no mutan el estado almacenado.
12. La interfaz muestra feedback de éxito o error.
13. Existe reinicio explícito con confirmación.
14. Los cambios persisten localmente.
15. La validación de consistencia revisa estados y relaciones.
16. La reversión actualiza los indicadores al recalcularlos.
17. Los importes del contexto son enteros en euros y se redondean a céntimos al calcular.
18. No existe transacción económica real.

## Contabilización explícita

- **Asignados:** décimos en estado `available` o `sold` que conservan `assignedSellerId`.
- **Disponibles:** décimos en estado `available`, asignados y no vendidos.
- **Sin asignar:** décimos en estado `unassigned`.
- **Devueltos pendientes:** décimos en estado `returned`.
- **Devueltos históricos por vendedor:** operaciones de tipo `return` asociadas al vendedor.
- **Reasignados:** tras reasignación vuelven a estado `available` con el nuevo vendedor.
- **Porcentaje de venta de campaña:** vendidos / total × 100, con cero si no hay décimos.
- **Porcentaje por vendedor:** vendidos / actualmente asignados × 100, con cero si no hay asignados.

## Requisitos técnicos

- Angular standalone components.
- TypeScript estricto.
- Angular Router con lazy loading.
- Signals y computed.
- Reactive Forms.
- HttpClient para recursos JSON locales.
- Bootstrap 5.
- Sin backend, autenticación, API externa ni base de datos.
- Pruebas Vitest para el motor de negocio.

## Requisitos académicos

- Tutorial navegable en español.
- Cobertura de justificación, instalación, primeros pasos, utilización, funcionamiento y conclusiones.
- Más de 5.000 palabras de explicación educativa en el cuerpo de las lecciones, además de ejemplos y demostraciones.
- Memoria académica en borrador Markdown.
- Declaración transparente de uso de IA.
- Trazabilidad de rúbrica.
- Proyecto preparado para continuidad y posterior publicación.

## Limitaciones explícitas

- Dependencias no instaladas por restricción de red/autorización.
- `package-lock.json` no generado.
- Build no ejecutado.
- Pruebas no ejecutadas.
- Capturas reales no generadas.
- Memoria DOCX/PDF no generada por ausencia de herramientas de conversión.
