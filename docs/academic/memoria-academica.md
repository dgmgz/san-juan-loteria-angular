# Memoria académica — Borrador editable

> **Importante:** este documento es un borrador generado con asistencia de IA. Debe ser revisado, personalizado y validado por el estudiante antes de su entrega. La versión final deberá convertirse a PDF y no superar 10 páginas. No contiene afirmaciones de experiencia personal que el estudiante deba dar por válidas sin revisión.

---

## 1. Portada

**Título:** Desarrollo de un sistema de gestión de lotería mediante Angular: tutorial práctico de un framework frontend

**Asignatura:** Desarrollo de Aplicaciones en Red

**Titulación:** Grado en Ingeniería Informática

**Universidad:** Universidad Internacional de La Rioja (UNIR)

**Estudiante:** `[NOMBRE_Y_APELLIDOS_PENDING]`

**Fecha:** `[FECHA_DEFINITIVA_PENDING]`

**Repositorio:** `GITHUB_REPOSITORY_URL_PENDING`

**Aplicación publicada:** `GITHUB_PAGES_URL_PENDING`

---

## 2. Introducción y objetivos

La actividad consiste en investigar y explicar un framework de desarrollo frontend mediante un tutorial navegable y una aplicación de ejemplo. El framework seleccionado ha sido Angular, y ambos elementos se han integrado en una única aplicación web.

El caso práctico elegido es la simulación de la gestión de una campaña de lotería de Navidad inspirada en una necesidad real de digitalización de la Cofradía de San Juan Evangelista de Ocaña. La aplicación no se conecta con sistemas reales ni reproduce una plataforma existente. Todos los vendedores, operaciones e importes acumulados son ficticios.

Los objetivos del proyecto son:

1. Explicar qué es Angular, para qué sirve y cómo se utiliza.
2. Documentar la instalación, ejecución y compilación de una aplicación Angular.
3. Mostrar una progresión desde un Hello World hasta una aplicación estructurada.
4. Implementar un caso funcional con componentes, servicios, formularios, routing, Signals, JSON y persistencia local.
5. Relacionar cada explicación teórica con código real del proyecto.
6. Preparar el proyecto para una posterior publicación en GitHub y GitHub Pages.

---

## 3. Contexto y motivación

La Cofradía organiza una campaña anual de venta de lotería en la que se distribuyen series y décimos entre distintos vendedores. Este contexto ofrece un dominio adecuado para una aplicación frontend porque incluye entidades, reglas de negocio, formularios, tablas, indicadores, navegación y operaciones reversibles.

La motivación académica no ha sido construir un producto comercial, sino demostrar el aprendizaje de Angular mediante un problema realista. El dominio permite explicar de forma natural:

- Modelado de entidades con TypeScript.
- Componentes reutilizables.
- Estado compartido entre pantallas.
- Formularios validados.
- Navegación entre vistas.
- Persistencia tras recargar.
- Actualización automática de indicadores.
- Pruebas de reglas críticas.

El resultado debe entenderse como una simulación educativa independiente y no como una plataforma real de venta.

---

## 4. Justificación tecnológica

Angular es un framework frontend basado en TypeScript que proporciona una arquitectura integrada para construir aplicaciones SPA. Entre sus capacidades se encuentran componentes, plantillas declarativas, inyección de dependencias, routing, formularios reactivos, cliente HTTP, tooling de compilación y soporte moderno de reactividad mediante Signals.

Se ha elegido Angular por las siguientes razones:

- Ofrece convenciones claras y una arquitectura completa.
- Facilita el uso de TypeScript estricto.
- Integra soluciones oficiales para routing, formularios y HTTP.
- Permite explicar una aplicación completa sin depender de múltiples librerías de terceros.
- Es una tecnología habitual en aplicaciones empresariales.
- Su enfoque basado en componentes favorece la reutilización y mantenibilidad.

Frente a React, Angular reduce el número de decisiones externas necesarias porque incorpora más funcionalidades oficiales. Frente a Vue, presenta una curva inicial más exigente, pero una estructura especialmente clara para proyectos tipados y equipos que valoran convenciones. Flutter Web no se ajusta igualmente al objetivo de trabajar tecnologías web estándar.

---

## 5. Arquitectura y diseño

La aplicación se ha organizado como una SPA Angular con dos áreas integradas:

1. **Aplicación de gestión:** campaña, vendedores, series, asignaciones, ventas, devoluciones, portal e historial.
2. **Tutorial:** índice, capítulos, ejemplos de código y demostraciones interactivas.

La arquitectura distingue tres niveles principales:

- **Motor de dominio:** funciones TypeScript puras en `lottery-engine.ts` para generación, asignación, ventas, devoluciones, métricas y validación.
- **Store Angular:** `LotteryStoreService`, que utiliza Signals, computed, HttpClient y LocalStorage.
- **Presentación:** componentes standalone y pantallas agrupadas por funcionalidad.

Los indicadores no se almacenan como valores independientes. Se calculan a partir del estado real de los décimos, lo que evita inconsistencias. Las operaciones relevantes quedan registradas en un historial para mantener trazabilidad.

El sistema visual utiliza Bootstrap 5 como base responsive y un sistema propio con verde institucional, granate complementario y dorado discreto. Se ha creado un logotipo provisional que debe sustituirse solo por un recurso autorizado.

---

## 6. Desarrollo de la aplicación

La aplicación implementa una campaña ficticia de Lotería de Navidad 2026 con el número 85812, 60 series y 10 décimos por serie. Los vendedores son personajes o entidades inventadas. Las funcionalidades desarrolladas en código son:

- Panel con indicadores dinámicos.
- Consulta y edición validada de campaña.
- Listado, búsqueda, filtrado, ordenación y edición de vendedores.
- Consulta de series y fracciones.
- Selección y asignación de décimos.
- Registro y reversión de ventas simuladas.
- Devolución y reasignación de décimos.
- Portal simplificado de vendedor sin autenticación.
- Historial de operaciones.
- Persistencia en LocalStorage.
- Reinicio de datos de demostración.

Las reglas críticas impiden vender décimos no asignados, asignar dos veces un mismo décimo, reasignar ventas sin revertirlas o desactivar vendedores con décimos asignados.

---

## 7. Organización del tutorial

El tutorial se encuentra integrado en la propia aplicación y consta de 20 capítulos progresivos. Comienza con la justificación, prerrequisitos e instalación; continúa con Hello World, estructura del proyecto, TypeScript, componentes, binding, templates, comunicación, servicios, Signals, routing, formularios, datos JSON, persistencia, accesibilidad, testing y compilación; finaliza con conclusiones.

Cada lección incluye, según corresponda:

- Nivel y duración estimada.
- Objetivos y prerrequisitos.
- Explicación conceptual.
- Aplicación concreta al proyecto San Juan.
- Ejemplo de código.
- Profundización guiada.
- Comprobación esperada.
- Errores habituales.
- Referencias.
- Navegación anterior y siguiente.

También se han implementado demostraciones interactivas de binding, eventos, control de flujo, componentes, comunicación, Signals, formularios reactivos, routing, JSON y persistencia. Estas demos están aisladas cuando es necesario para no alterar accidentalmente los datos principales.

El contenido educativo supera 5.000 palabras en los cuerpos de las lecciones, sin contar todos los ejemplos de código. La calidad pedagógica debe ser revisada por el estudiante antes de la entrega.

---

## 8. Pruebas y preparación del despliegue

Se ha preparado una suite de pruebas con Vitest para reglas críticas del dominio: generación de series, identificadores únicos, asignación, prevención de doble asignación, venta, reversión, devolución, reasignación, bloqueo de operaciones inválidas, cálculo de métricas, serialización y reinicio.

**Limitación verificable:** durante la generación de este paquete no fue posible instalar dependencias porque el acceso directo al registry público de npm no funcionaba y no se autorizó usar el mirror interno disponible. En consecuencia:

- No se generó `package-lock.json`.
- No se ejecutó `npm test`.
- No se ejecutó `npm run build`.
- No se generaron capturas reales.
- No se verificó responsive ni navegación en ejecución.

Se realizó una comprobación sintáctica estática de los ficheros TypeScript mediante el compilador disponible en el entorno de edición, sin detectar errores de sintaxis. Además, el motor de negocio fue transpilado de forma independiente y superó un smoke test de reglas críticas: generación de 600 décimos, asignación, bloqueo de operaciones inválidas, venta, reversión, devolución, reasignación, importes y serialización. Estas comprobaciones no sustituyen a la compilación Angular ni a la suite Vitest completa.

El proyecto se ha preparado documentalmente para publicación posterior en GitHub Pages. Las URL finales son pendientes y se han representado mediante marcadores. La estrategia definitiva de rutas —hash routing o copia de `404.html`— deberá decidirse y verificarse durante la publicación.

---

## 9. Cumplimiento de la rúbrica y declaración de uso de IA

La matriz completa de trazabilidad se encuentra en `RUBRIC_TRACEABILITY.md`. De forma resumida:

- **C1:** el tutorial cubre todas las secciones oficiales mediante 20 capítulos.
- **C2:** la aplicación de ejemplo implementa un caso de gestión amplio.
- **C3:** el alcance abarca instalación, uso, arquitectura, calidad y despliegue.
- **C4:** las explicaciones se conectan con código y demostraciones reales.
- **C5:** se incluye documentación técnica, académica y de traspaso.

No debe asignarse la máxima calificación de forma automática porque faltan validaciones ejecutables y revisión humana.

Se ha utilizado inteligencia artificial mediante Devin para diseñar la arquitectura, generar código, redactar contenido, implementar componentes, preparar pruebas y documentar el proyecto. El estudiante especificó el tema, restricciones, contexto y objetivos. La revisión posterior mediante ChatGPT u otras herramientas está prevista, pero **no se había realizado** al generar este borrador. La declaración detallada está en `AI_USAGE.md` y debe mantenerse de forma transparente.

---

## 10. Conclusiones, referencias y enlaces

El proyecto demuestra cómo Angular permite construir una aplicación frontend completa sin backend, utilizando componentes, servicios, formularios, routing, reactividad y persistencia local. El caso de lotería aporta un dominio comprensible y suficientemente rico para explicar conceptos reales en lugar de ejemplos aislados.

Entre las ventajas observadas se encuentran la estructura clara, el tipado, la reutilización y el tooling integrado. Entre las limitaciones se encuentran la curva inicial de aprendizaje, la verbosidad de algunas configuraciones y la necesidad de comprender varios conceptos antes de obtener una aplicación completa.

El resultado actual constituye una base amplia de trabajo, pero no debe presentarse como verificado hasta completar instalación, pruebas, compilación, revisión visual y publicación. Estas acciones quedan claramente documentadas para la siguiente fase.

### Referencias bibliográficas

- Angular. Documentación oficial: https://angular.dev/
- TypeScript. Documentación oficial: https://www.typescriptlang.org/docs/
- Node.js. Documentación oficial: https://nodejs.org/docs/latest/api/
- npm. Documentación oficial: https://docs.npmjs.com/
- Bootstrap. Documentación oficial: https://getbootstrap.com/docs/5.3/getting-started/introduction/
- GitHub Pages. Documentación oficial: https://docs.github.com/es/pages
- MDN Web Docs: https://developer.mozilla.org/es/docs/Web

### Enlaces finales pendientes

- Repositorio: `GITHUB_REPOSITORY_URL_PENDING`
- Aplicación: `GITHUB_PAGES_URL_PENDING`

### Capturas definitivas

`[CAPTURAS_DEFINITIVAS_PENDING]`

### Validación personal del estudiante

`[VALIDACION_PERSONAL_DEL_ESTUDIANTE_PENDING]`
