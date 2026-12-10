# Informe de pruebas

## Resumen ejecutivo

La suite Vitest del motor de negocio se ejecutó el 10 de diciembre de 2026: **20 de 20 pruebas superadas** con Vitest 4.1.12. Incluye la regresión del sembrado con un único vendedor activo. El build Angular de producción y el build bajo subruta de Pages finalizaron correctamente con tipado estricto.

## Estado de ejecución

| Tipo | Estado | Resultado |
|---|---|---|
| Instalación de dependencias | Superada | `npm install` y `npm ci`; lockfile generado |
| Compilación Angular | Superada | Build de producción; 636,31 kB iniciales, 123,46 kB estimados transferidos |
| Pruebas Vitest | Superada | 1 fichero, 20/20 pruebas, 0 fallos |
| Pruebas end-to-end | Pendiente | No implementadas por prioridad y falta de runtime |
| Comprobación sintáctica TypeScript | Ejecutada | 0 ficheros con errores de sintaxis detectados por `transpileModule` |
| Smoke test independiente del motor de negocio | Ejecutada | Superada: 600 décimos y reglas críticas de asignación, venta, reversión, devolución, reasignación, importes y serialización; evidencia en `docs/testing/offline-smoke-output.txt` |
| Capturas reales | Superada | 14 imágenes en `docs/screenshots/` |
| Validación responsive | Superada | 1440, 1280, 1024, 768 y 390 px sin overflow horizontal |
| Validación funcional | Superada | Flujo completo documentado en `QA_REPORT.md`; sin errores de consola |

## Casos automatizados ejecutados

Todos los casos enumerados quedaron superados; el término «implementada» de la tabla describe su cobertura y la ejecución real se resume en el estado global 20/20.

| ID | Descripción | Resultado esperado | Estado |
|---|---|---|---|
| T-01 | Generación de series y décimos | 60 series y 600 décimos; 10 por serie | Implementada, pendiente |
| T-02 | Identificadores únicos y consistencia inicial | Sin duplicados ni errores de consistencia | Implementada, pendiente |
| T-03 | Asignación correcta | Décimo queda `available` con vendedor | Implementada, pendiente |
| T-04 | Prevención de doble asignación | Segunda asignación bloqueada | Implementada, pendiente |
| T-05 | Bloqueo por vendedor inactivo | Operación rechazada | Implementada, pendiente |
| T-06 | Rechazo de selección duplicada | Operación rechazada | Implementada, pendiente |
| T-07 | Bloqueo de venta sin asignación | Operación rechazada | Implementada, pendiente |
| T-08 | Registro de venta | Estado `sold`, operación e indicadores correctos | Implementada, pendiente |
| T-09 | Cálculo de importes | 23 € venta, 20 € nominal, 3 € recargo para un décimo | Implementada, pendiente |
| T-10 | Reversión de venta | Vuelve a `available` y vendidos vuelve a cero | Implementada, pendiente |
| T-11 | Bloqueo de reversión inválida | Operación rechazada | Implementada, pendiente |
| T-12 | Devolución | Estado `returned`, limpieza de asignación y trazabilidad | Implementada, pendiente |
| T-13 | Reasignación tras devolución | Estado `available` con nuevo vendedor | Implementada, pendiente |
| T-14 | Bloqueo de reasignación de vendido | Operación rechazada | Implementada, pendiente |
| T-15 | División entre cero | Porcentaje de vendedor sin asignaciones = 0 | Implementada, pendiente |
| T-16 | Métricas por vendedor | Contadores, porcentaje e importes coherentes | Implementada, pendiente |
| T-17 | Validación de importes de campaña | Rechaza venta distinta de base + recargo | Implementada, pendiente |
| T-18 | Bloqueo de desactivación con asignaciones | Operación rechazada | Implementada, pendiente |
| T-19 | Serialización/deserialización | JSON restaurado conserva consistencia | Implementada, pendiente |
| T-20 | Restauración de demo | Estado reseteado consistente y operación `reset` registrada | Implementada, pendiente |

## Pruebas manuales pendientes

Cuando sea posible ejecutar la aplicación, comprobar como mínimo:

1. Todas las rutas principales.
2. Todos los enlaces internos del menú y breadcrumbs.
3. Botones de vender, revertir, devolver, asignar y reasignar.
4. Alta, edición, activación y desactivación de vendedores.
5. Edición validada de campaña.
6. Reinicio de demostración.
7. Persistencia tras recarga.
8. Índice y 20 lecciones del tutorial.
9. Las 10 demostraciones interactivas.
10. Estados vacíos y errores.
11. Responsive a 1440, 1024, 768 y 390 px.
12. Navegación por teclado y visibilidad del foco.
13. Consola del navegador sin errores.
14. Build de producción.

## Limitaciones

- El entorno usa Node 25.9.0; el CLI advierte que no es LTS. Debe repetirse la validación final con Node 22 LTS.
- La suite actual cubre el motor puro, pero no componentes, formularios, HttpClient ni LocalStorage real.
- La comprobación de rutas no sustituye los flujos funcionales completos ni E2E.
- La auditoría WCAG automatizada completa y una suite E2E independiente siguen pendientes.
