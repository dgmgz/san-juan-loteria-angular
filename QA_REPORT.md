# Informe de validación funcional y visual

Fecha: 10 de diciembre de 2026.

## Flujos de gestión comprobados

Se ejecutó la SPA y se verificó en navegador: edición de campaña; alta de vendedor ficticio; asignación; venta; reversión; devolución; reasignación; venta desde el portal; persistencia tras recarga; y trazabilidad completa en el historial. El recorrido mostró feedback correcto y ningún error de consola.

## Tutorial y demostraciones

Se verificaron los 20 capítulos y once demos enlazadas: componentes, binding/eventos, control de flujo, comunicación, servicios, Signals, routing, formularios, JSON, persistencia y responsive/accesibilidad. El progreso persistió tras recargar.

## Responsive

Panel comprobado a 1440, 1280, 1024, 768 y 390 px. No hubo desbordamiento horizontal. La navegación completa permanece visible hasta 1024 px; a 768 y 390 px aparece el menú móvil.

## Evidencias y límites

Las capturas reales están en `docs/screenshots/`; build y pruebas en `TEST_REPORT.md`. La validación funcional fue dirigida mediante navegador, pero no existe todavía una suite E2E independiente ni una auditoría WCAG automatizada completa. El despliegue remoto requiere autorización. El entorno local usa Node 25 no LTS; `.nvmrc` y CI fijan Node 22.
