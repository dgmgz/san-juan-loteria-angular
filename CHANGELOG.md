# Changelog

## 1.2.0 — Entrega y publicación

- Publicado el repositorio bajo la cuenta `dgmgz` con autoría de David Gómez-Monedero González.
- Desplegada y verificada la aplicación en GitHub Pages mediante Node 22 y GitHub Actions.
- Generadas la memoria editable DOCX y su versión PDF A4 de nueve páginas.
- Revisadas visualmente todas las páginas y comprobada la ausencia de marcadores pendientes.

## 1.1.0 — Validación funcional y preparación de entrega

- Verificados todos los flujos de gestión, persistencia e historial en navegador.
- Añadidas demos de servicios y responsive/accesibilidad; once demos enlazadas en total.
- Añadidos hash routing, `.nvmrc` y workflow de GitHub Pages con Node 22.
- Actualizado Vitest a 4.1.12 y ampliada la suite a 20 pruebas.
- Validado responsive en cinco anchos y generadas 14 capturas reales.
- Añadido `QA_REPORT.md` y actualizada la documentación de instalación y despliegue.

## 1.0.1 — Auditoría y primera validación local

### Corregido

- Templates de dashboard e índice del tutorial incompatibles con el control de flujo de Angular 19.
- Valores potencialmente nulos de pipes bajo `strictTemplates`.
- Sembrado de demostración cuando existen uno o dos vendedores activos.
- Imports y expresión redundantes del portal de vendedor.

### Verificado

- `npm install` y `npm ci`; `package-lock.json` generado.
- Build de producción correcto.
- Vitest: 19/19 pruebas superadas.
- Diez rutas principales sin alertas de carga ni errores de consola.

### Documentado

- `INITIAL_AUDIT.md`, `AGENTS.md` y `PROJECT_PLAN.md`.
- Riesgo de Node 25 no LTS y vulnerabilidades pendientes de mitigación controlada.

## 1.0.0 — Paquete inicial de traspaso

### Añadido

- Estructura Angular 19 objetivo con standalone components.
- Identidad visual provisional SAN JUAN.
- Página de inicio.
- Dashboard con indicadores calculados dinámicamente.
- Gestión de campaña.
- Gestión de vendedores con formularios reactivos.
- Gestión de series, décimos y asignaciones.
- Registro y reversión de ventas simuladas.
- Devoluciones y reasignaciones.
- Portal de demostración del vendedor.
- Historial de operaciones.
- Persistencia en LocalStorage.
- Reinicio de datos de demostración.
- Tutorial Angular navegable con 20 capítulos.
- Buscador de lecciones y progreso persistente.
- Demostraciones interactivas de binding, eventos, control de flujo, componentes, comunicación, Signals, formularios, routing, JSON y persistencia.
- Suite de pruebas Vitest del motor de negocio.
- Documentación técnica y académica.
- Borrador de memoria en Markdown.
- Documentación de despliegue posterior.
- Documento de traspaso HANDOVER.md.
- Estado estructurado PROJECT_STATUS.json.

### No completado por restricciones del entorno

- Instalación de dependencias.
- Generación de `package-lock.json`.
- Compilación.
- Ejecución de pruebas.
- Capturas reales.
- Build de producción.
- Conversión de memoria a DOCX/PDF.
