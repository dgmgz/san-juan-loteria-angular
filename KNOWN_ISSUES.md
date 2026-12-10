# Incidencias conocidas y limitaciones reales

## Críticas antes de continuar

1. **Node no LTS.** El equipo usa Node 25.9.0; build y pruebas pasan, pero Angular CLI recomienda una línea LTS. Repetir con Node 22 antes de entregar.
2. **Vulnerabilidades heredadas.** Tras actualizar Vitest y aplicar fixes compatibles quedan 49 incidencias (2 bajas, 29 moderadas, 15 altas y 3 críticas), concentradas en Angular 19/CLI y su toolchain. Resolverlas exige migrar Angular 21, cambio mayor fuera de esta fase.
3. **Cobertura parcial.** 20 pruebas del motor pasan y los flujos UI se validaron manualmente, pero faltan pruebas automatizadas de componentes y E2E.
4. **Accesibilidad.** Foco, semántica y responsive fueron revisados; falta auditoría WCAG automatizada completa.
5. **Publicación pendiente.** Workflow y hash routing están preparados, pero no existe remoto ni URL hasta autorización.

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
