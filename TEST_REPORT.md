# Informe de pruebas

## Resumen ejecutivo

Se ha implementado una suite de pruebas automatizadas para el motor de negocio en `tests/lottery-engine.spec.ts`. **No se ha podido ejecutar** porque las dependencias npm no pudieron instalarse en el entorno de creación. La red no permitía acceso directo al registry público y no se autorizó utilizar el mirror interno disponible.

Además, se realizó una comprobación sintáctica estática de los ficheros TypeScript mediante el compilador TypeScript disponible en el entorno de edición. Esa comprobación **no sustituye** a compilación Angular ni pruebas reales.

## Estado de ejecución

| Tipo | Estado | Resultado |
|---|---|---|
| Instalación de dependencias | Pendiente | No ejecutada por restricción de red/autorización |
| Compilación Angular | Pendiente | No ejecutada |
| Pruebas Vitest | Pendiente | No ejecutadas |
| Pruebas end-to-end | Pendiente | No implementadas por prioridad y falta de runtime |
| Comprobación sintáctica TypeScript | Ejecutada | 0 ficheros con errores de sintaxis detectados por `transpileModule` |
| Smoke test independiente del motor de negocio | Ejecutada | Superada: 600 décimos y reglas críticas de asignación, venta, reversión, devolución, reasignación, importes y serialización; evidencia en `docs/testing/offline-smoke-output.txt` |
| Capturas reales | Pendiente | No generadas porque la app no pudo ejecutarse |
| Validación responsive manual | Pendiente | No verificada |
| Validación de rutas/botones | Pendiente | No verificada |

## Casos automatizados implementados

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

- La comprobación sintáctica no resuelve imports de Angular ni valida templates.
- No puede afirmarse que los tests pasan hasta ejecutar `npm test`.
- No puede afirmarse que el build funciona hasta ejecutar `npm run build`.
- Las capturas incluidas en el ZIP son inexistentes para no fabricar evidencias falsas.
