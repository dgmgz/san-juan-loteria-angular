# Guía operativa para agentes

## Objetivo y alcance

Proyecto individual de UNIR para «Desarrollo de Aplicaciones en Red». Integra una SPA Angular de gestión simulada de lotería y un tutorial navegable que explica Angular mediante el mismo caso práctico. La prioridad académica es el tutorial (rúbrica: secciones 3 puntos, aplicación 2, alcance 2, claridad 2 y documentación 1).

## Restricciones

- Mantener Angular y la arquitectura existente; aplicar cambios incrementales.
- No conectar backend, Firebase, pagos ni sistemas reales.
- Usar exclusivamente datos ficticios y conservar el aviso académico.
- No incluir credenciales, datos personales ni información corporativa.
- No publicar, crear remotos o hacer `push` sin autorización expresa.
- No afirmar que una comprobación está superada sin evidencia ejecutada.

## Arquitectura y reglas principales

- Standalone components y rutas lazy en `src/app/app.routes.ts`.
- Estado reactivo y persistencia local en `LotteryStoreService`.
- Reglas puras en `lottery-engine.ts`; 60 series, 10 décimos por serie y estados excluyentes.
- Una venta exige asignación previa. Un vendido debe revertirse antes de devolver o reasignar.
- Las métricas se calculan desde el estado y deben evitar negativos y divisiones por cero.
- Tutorial y ejemplos en `src/assets/data/tutorial/lessons.json`; relacionar siempre conceptos con San Juan.

## Entorno y comandos

Angular 19.2 y TypeScript 5.7. Usar una versión LTS compatible de Node (preferentemente Node 22). El equipo auditado solo tiene Node 25.9.0; aunque compila, el CLI lo marca como no LTS.

```bash
npm ci
npm start
npm test
npm run build
```

## Política de calidad y documentación

Antes de cerrar un cambio, ejecutar las pruebas pertinentes y el build. Mantener actualizados `PROJECT_PLAN.md`, `PROJECT_STATUS.json`, `TEST_REPORT.md`, `KNOWN_ISSUES.md`, `CHANGELOG.md` y, cuando cambie el alcance, el resto de documentación de raíz. Referencias principales: `HANDOVER.md`, `REQUIREMENTS.md`, `ARCHITECTURE.md`, `RUBRIC_TRACEABILITY.md` e `INITIAL_AUDIT.md`.
