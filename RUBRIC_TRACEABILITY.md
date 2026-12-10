# Matriz de trazabilidad de la rúbrica

No se garantiza una calificación. La tabla registra evidencias verificadas el 10 de diciembre de 2026.

| Criterio | Evidencias reales | Ficheros y pantallas | Carencias |
|---|---|---|---|
| **C1. Secciones (3)** | 20 capítulos navegables: justificación, instalación, Hello World, uso, arquitectura, componentes, servicios, Signals, formularios, datos, persistencia, testing, despliegue y conclusiones. | `lessons.json`, índice y lecciones; 7.661 palabras aproximadas contando cadenas del JSON. | Revisión final de voz académica por el estudiante. |
| **C2. Aplicación (2)** | Campaña, vendedores, series, asignación, venta, reversión, devolución, reasignación, portal, historial, métricas y persistencia probados de extremo a extremo. | `features/*`, `lottery-engine.ts`, `lottery-store.service.ts`, `QA_REPORT.md`. | No hay backend por decisión de alcance. |
| **C3. Alcance (2)** | Progresión inicial–avanzada y once demos: componentes, binding/eventos, flujo, comunicación, servicios, Signals, routing, formularios, JSON, persistencia y responsive. | Capítulos 1–20 y `tutorial-demos.component.ts`. | Puede ampliarse, pero cubre el mínimo oficial. |
| **C4. Claridad (2)** | Objetivos, prerrequisitos, código, explicación aplicada, comprobaciones, referencias, buscador, breadcrumbs, navegación y enlaces contextuales. | Tutorial y enlaces “¿Cómo funciona en Angular?”. | Validación personal de comprensión pendiente. |
| **C5. Documentación (1)** | README, arquitectura, requisitos, auditoría, plan, QA, pruebas, despliegue, IA, capturas, memoria editable y continuidad. | Raíz, `docs/academic/` y 14 PNG reales. | Faltan nombre, URLs reales, reflexión personal y PDF final ≤10 páginas. |

## Evidencia técnica transversal

- `npm ci` reproducible.
- Build de producción y build para subruta de Pages correctos.
- Vitest 4.1.12: 20/20 pruebas.
- Flujos completos y LocalStorage verificados sin errores de consola.
- Responsive a 1440, 1280, 1024, 768 y 390 px sin overflow horizontal.
- Hash routing y workflow de Pages preparados, todavía sin publicación.

## Riesgos restantes

Node local no LTS; auditoría WCAG automatizada y E2E independientes pendientes; vulnerabilidades heredadas de Angular 19 requieren migración mayor; publicación y memoria definitiva dependen de autorización y datos del estudiante.
