# Plan de proyecto

| ID | Pri. | Tarea y criterio de aceptación | Estado | Evidencia / ficheros | Dependencias o bloqueo |
|---|---|---|---|---|---|
| P0-01 | P0 | Auditar paquete, entorno, secretos y arquitectura | Completado | `INITIAL_AUDIT.md` | — |
| P0-02 | P0 | Crear restauración local antes de cambios | Completado | commit `8d040f3` | — |
| P0-03 | P0 | Instalar y fijar dependencias; `npm ci` reproducible | Completado | `package-lock.json`; `npm ci` correcto | Repetir con Node LTS antes de entregar |
| P0-04 | P0 | Build estricto de producción sin errores | Completado | `npm run build`; `dist/` | Repetir con Node 22 |
| P0-05 | P0 | Suite crítica totalmente verde | Completado | 19/19 Vitest | Ampliar persistencia/formularios |
| P0-06 | P0 | Ejecutar app y validar rutas/flujos/persistencia/consola | Completado | `QA_REPORT.md` | — |
| P0-07 | P0 | Auditar 20 capítulos y demos con evidencias reales | Completado | 20 capítulos y 11 demos verificadas | Revisión humana final de estilo |
| P1-01 | P1 | Resolver o documentar vulnerabilidades sin cambios indiscriminados | Completado | Vitest 4.1.12; 49 riesgos heredados documentados | Migración Angular mayor aplazada |
| P1-02 | P1 | Validar 1440/1280/1024/768/390 y corregir UI | Completado | `QA_REPORT.md`; capturas | — |
| P1-03 | P1 | Auditar teclado, foco, semántica y contraste | Pendiente | informe accesibilidad | P0-06 |
| P1-04 | P1 | Añadir E2E de rutas y flujos esenciales | Pendiente | pruebas automatizadas | P0-06 |
| P1-05 | P1 | Preparar hash routing/workflow de GitHub Pages | Completado | `app.config.ts`, workflow, build subruta | Despliegue requiere aprobación |
| P1-06 | P1 | Generar capturas reales y actualizar documentación | Completado | 14 PNG en `docs/screenshots/` | — |
| P1-07 | P1 | Revisar memoria editable y trazabilidad final | En progreso | Markdown, DOCX y PDF | Verificación final tras despliegue |
| PUB-01 | P1 | Crear remoto y desplegar | En progreso | Cuenta `dgmgz` y URLs autorizadas | Verificar workflow |
| MEM-01 | P1 | PDF definitivo ≤10 páginas | En progreso | Nombre y URLs incorporados | Render e inspección final |
