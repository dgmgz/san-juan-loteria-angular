# Incidencias conocidas y limitaciones reales

## Críticas antes de continuar

1. **Node no LTS.** El equipo usa Node 25.9.0; build y pruebas pasan, pero Angular CLI recomienda una línea LTS. Repetir con Node 22 antes de entregar.
2. **Vulnerabilidades de toolchain.** `npm audit` informa 53 incidencias (1 baja, 32 moderadas, 15 altas y 5 críticas). No se aplicó `--force`; Angular 19 y Vitest 2 requieren una estrategia de actualización controlada.
3. **Cobertura parcial.** 19 pruebas del motor pasan, pero faltan pruebas de componentes, formularios, persistencia real y E2E.
4. **Validación de navegador parcial.** Las rutas principales cargan y la consola no muestra errores; faltan todos los flujos completos.
5. **Capturas reales ausentes.** No se han fabricado capturas ficticias.

## Limitaciones funcionales

- La aplicación usa LocalStorage; no hay sincronización entre usuarios.
- No existe autenticación ni autorización real.
- El portal del vendedor es una simulación sin control de acceso.
- Las operaciones son ficticias y no representan ventas reales.
- La campaña es única; no hay gestión multicampaña.
- Las asignaciones históricas no implementan cierre complejo de asignaciones anteriores; la trazabilidad principal se conserva mediante operaciones.
- No existe exportación de datos.
- No hay pruebas end-to-end implementadas.

## Limitaciones visuales y de accesibilidad

- El logotipo es provisional.
- No se ha realizado auditoría WCAG completa.
- La navegación por teclado y contraste están diseñados, pero no verificados en ejecución.
- El comportamiento responsive está implementado mediante CSS/Bootstrap, pero no validado en los anchos objetivo.

## Riesgos técnicos pendientes

- Angular puede detectar errores estrictos de templates no visibles en la comprobación sintáctica básica.
- Las versiones objetivo pueden requerir ajuste tras resolver dependencias.
- `bootstrap-icons` puede incrementar el tamaño inicial si se importa completo.
- GitHub Pages puede requerir hash routing o `404.html` para recargar rutas internas.
- El lockfile debe revisarse para evitar URLs internas o configuraciones no portables si se instala desde un mirror.

## Pendiente de validación humana

- Revisión académica del contenido del tutorial.
- Corrección de estilo y adaptación a la voz del estudiante.
- Validación de comandos y versiones.
- Capturas definitivas.
- Memoria personalizada y convertida a PDF.
- Comprobación de que no se copian recursos protegidos ni datos reales.
