# Auditoría inicial — 10 de diciembre de 2026

## Estado recibido

Paquete de 58 ficheros sin repositorio Git, `node_modules`, lockfile, build ni capturas. La documentación declaraba correctamente que Angular y Vitest no se habían ejecutado. Se creó el punto de restauración local `8d040f3` antes de instalar o modificar código. No existe remoto.

## Arquitectura detectada

SPA Angular 19 con standalone components, carga diferida de pantallas, Signals, formularios reactivos, HttpClient para JSON locales y LocalStorage. El dominio se separa entre modelos, motor puro, store y componentes. Incluye 20 lecciones en JSON, 10 demos declaradas y una suite Vitest del motor.

## Entorno y dependencias

- macOS x86_64; 32 GiB libres al inicio.
- Node del sistema: 25.9.0, no LTS y no recomendado por Angular CLI.
- No se encontró una versión LTS de Node instalada; Node 22 es la versión recomendada para la entrega reproducible.
- npm 11.12.1; registro público `https://registry.npmjs.org/`.
- Resueltas inicialmente: Angular core 19.2.25, CLI 19.2.27, TypeScript 5.7.3, Bootstrap 5.3.9, Bootstrap Icons 1.13.2 y Vitest 2.1.9.

## Evidencias y problemas encontrados

1. El primer build falló por alias `as` usados en ramas `@else if` no admitidas y por valores de pipes potencialmente nulos. Corregido sin relajar `strictTemplates`.
2. Una de 19 pruebas falló: el sembrado no generaba datos si había menos de tres vendedores activos. Corregido para reutilizar vendedores activos de forma segura; 19/19 pasan.
3. El build de producción ya finaliza, con 636,31 kB iniciales (123,46 kB estimados transferidos).
4. El CLI avisa al usar Node 25; se documenta Node 22 LTS como entorno objetivo.
5. `npm audit` informó 53 incidencias (1 baja, 32 moderadas, 15 altas y 5 críticas), principalmente en toolchain antigua. No se aplicó `--force`; requiere mitigación controlada y valoración del impacto en esta SPA local sin SSR.
6. La búsqueda inicial no encontró secretos, claves privadas, Firebase ni credenciales. Sí existe una explicación pedagógica genérica sobre registros corporativos que conviene revisar por estilo, no por exposición.
7. Faltan validación funcional completa en navegador, responsive, accesibilidad, capturas, E2E, workflow de Pages y memoria final.

## Riesgos y prioridades

- P0: repetir build y pruebas con Node LTS antes de la entrega; `npm ci` ya es reproducible, pero la cobertura de persistencia/formularios aún es insuficiente.
- P0: auditoría funcional de todas las rutas y operaciones, consola y tutorial/demos.
- P1: vulnerabilidades de dependencias, responsive, accesibilidad y capturas reales.
- P1: precisión pedagógica, trazabilidad de rúbrica, Pages y documentación académica.
- Bloqueados por datos/autorización: publicación remota, URLs reales, identidad del estudiante, logo autorizado y memoria PDF definitiva.
