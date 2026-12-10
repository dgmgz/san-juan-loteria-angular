# HANDOVER — Traspaso del proyecto SAN JUAN

## 1. Resumen ejecutivo

SAN JUAN es una aplicación Angular académica que combina:

- Una simulación funcional de gestión de lotería.
- Un tutorial práctico y navegable de Angular.
- Demostraciones interactivas conectadas con conceptos del framework.

Estado actual: **código fuente y documentación completos como paquete de traspaso, pero sin verificación ejecutable**. El siguiente asistente debe instalar dependencias, compilar, ejecutar pruebas y corregir errores antes de publicar.

Objetivos académicos cubiertos en diseño:

- Justificación del framework.
- Instalación y configuración.
- Primeros pasos.
- Utilización y funcionamiento.
- Aplicación de ejemplo elaborada.
- Conclusiones y documentación.

## 2. Prioridad absoluta de continuidad

No regenere el proyecto desde cero ni cambie su arquitectura innecesariamente. Primero:

```bash
npm install
npm ci
npm test
npm run build
npm start
```

Si `npm install` se realiza detrás de un mirror, revise que `package-lock.json` no contenga referencias internas antes de compartir el proyecto.

Después corrija errores concretos y actualice:

- `TEST_REPORT.md`
- `KNOWN_ISSUES.md`
- `PROJECT_STATUS.json`
- `README.md`
- memoria académica

## 3. Arquitectura

### Decisiones adoptadas

- Angular standalone components.
- Rutas lazy-loaded.
- Estado central en `LotteryStoreService`.
- Signals y computed para reactividad.
- Reglas puras en `lottery-engine.ts`.
- Persistencia serializable en LocalStorage.
- Tutorial cargado desde JSON.
- Bootstrap 5 con sistema visual propio.

### Ficheros clave

- `src/app/core/models/lottery.models.ts` — entidades y uniones de estado.
- `src/app/core/models/tutorial.models.ts` — modelo de lecciones.
- `src/app/core/services/lottery-engine.ts` — reglas de negocio puras.
- `src/app/core/services/lottery-store.service.ts` — estado reactivo/persistencia.
- `src/app/core/services/tutorial.service.ts` — carga y progreso del tutorial.
- `src/app/app.routes.ts` — navegación principal.
- `src/styles.css` — identidad visual global.
- `src/assets/data/campaign.json` — campaña ficticia.
- `src/assets/data/sellers.json` — vendedores ficticios.
- `src/assets/data/tutorial/lessons.json` — contenido educativo.
- `tests/lottery-engine.spec.ts` — pruebas previstas.

### Estructura de features

- `home` — presentación del proyecto.
- `dashboard` — indicadores.
- `campaign` — edición de campaña.
- `sellers` — CRUD limitado de vendedores.
- `lottery-series` — series y asignaciones.
- `sales` — ventas/reversiones.
- `returns` — devoluciones/reasignaciones.
- `seller-portal` — vista simplificada.
- `operations` — historial.
- `tutorial` — índice, lección y demos.

## 4. Entorno

### Versiones observadas en la máquina de creación

- Node.js: `v20.18.1`
- npm: `10.8.2`

### Versiones objetivo declaradas

- Angular: `^19.2.14`
- Angular CLI: `^19.2.15`
- TypeScript: `~5.7.3`
- Bootstrap: `^5.3.3`
- Bootstrap Icons: `^1.11.3`
- Vitest: `^2.1.9`

Estas versiones no quedaron resueltas en lockfile. Tras instalar, documente las versiones realmente usadas.

### Comandos previstos

```bash
npm install
npm ci
npm start
npm test
npm run build
```

No afirmar que funcionan hasta ejecutarlos.

## 5. Estado funcional

### Implementado en código fuente

- Dashboard dinámico.
- CRUD parcial de vendedores.
- Consulta/edición de campaña.
- Consulta de series y décimos.
- Asignación individual/masiva por selección.
- Ventas simuladas.
- Reversión de ventas.
- Devoluciones.
- Reasignaciones.
- Portal de vendedor.
- Historial filtrable.
- Persistencia local.
- Reinicio de demo.
- Tutorial completo en contenido JSON.
- 10 demos interactivas.

### Parcial o pendiente de verificar

- Todos los enlaces contextuales.
- Validación visual de formularios.
- Responsividad real.
- Accesibilidad de foco/teclado.
- Build de producción.
- Estado de pruebas.

### Descartado deliberadamente

- Backend.
- Base de datos.
- Autenticación real.
- APIs externas.
- Operaciones económicas reales.
- Gestión multicampaña compleja.
- LMS, rankings, certificados o gamificación.

## 6. Estado académico

### Capítulos completos en contenido

20/20 capítulos existen en `src/assets/data/tutorial/lessons.json`:

1. Introducción y justificación.
2. Prerrequisitos y herramientas.
3. Instalación y configuración.
4. Hello World.
5. Anatomía del proyecto.
6. TypeScript y dominio.
7. Componentes.
8. Data binding.
9. Templates y control de flujo.
10. Comunicación entre componentes.
11. Servicios e inyección.
12. Signals.
13. Routing.
14. Formularios.
15. JSON y HttpClient.
16. LocalStorage.
17. Responsive y accesibilidad.
18. Testing.
19. Compilación y despliegue.
20. Conclusiones.

### Pendiente académico

- Validar precisión y estilo.
- Personalizar memoria.
- Incluir nombre, fecha, URLs y capturas.
- Convertir memoria a PDF máximo 10 páginas.
- Revisar originalidad y normas de citación.

## 7. Estado de calidad

### Ejecutado

- Comprobación sintáctica estática de ficheros TypeScript: 0 errores sintácticos detectados por `transpileModule`.
- Validación de sintaxis JSON del tutorial.
- Smoke test independiente del motor de negocio: superado para generación y operaciones críticas.

### No ejecutado

- Instalación.
- Compilación Angular.
- Pruebas.
- End-to-end.
- Capturas.
- Revisión responsive en navegador.

### Posibles problemas a revisar primero

1. Errores de templates estrictos de Angular.
2. Tipos exactos de inputs/outputs.
3. Presupuesto de tamaño de build por Bootstrap Icons.
4. Estrategia de rutas en GitHub Pages.
5. Posible necesidad de ajustar la representación de devoluciones históricas.

## 8. Pendientes de publicación

1. Crear repositorio fuera de este entorno.
2. Resolver `GITHUB_REPOSITORY_URL_PENDING`.
3. Instalar dependencias y commitear `package-lock.json`.
4. Ejecutar pruebas y build.
5. Decidir hash routing o `404.html`.
6. Compilar con `--base-href /NOMBRE-DEL-REPOSITORIO/`.
7. Publicar en GitHub Pages.
8. Resolver `GITHUB_PAGES_URL_PENDING`.
9. Actualizar memoria y README.

Nombre de repositorio sugerido, no confirmado:

```text
san-juan-loteria-angular
```

## 9. Pendientes de revisión

- Sustituir logotipo provisional por recurso autorizado.
- Revisar contenido educativo completo.
- Ejecutar pruebas adicionales de UI.
- Tomar capturas reales.
- Personalizar memoria.
- Revisar ortografía y estilo en español de España.
- Confirmar que no hay datos personales reales.
- Revisar que no hay secretos ni configuraciones internas.

## 10. Instrucciones de continuidad

### Si hay errores de compilación

1. Leer el primer error completo, no solo el resumen.
2. Corregir el fichero indicado.
3. Evitar desactivar strict mode salvo justificación documentada.
4. Volver a ejecutar build.

### Si fallan pruebas

1. Comprobar primero invariantes del dominio en `lottery-engine.ts`.
2. No modificar tests solo para hacerlos pasar si la regla está mal.
3. Documentar en `TEST_REPORT.md` resultados reales.

### Si la aplicación arranca

1. Probar flujo principal: dashboard → series → asignación → ventas → reversión → devolución → reasignación.
2. Recargar y verificar persistencia.
3. Reiniciar demo.
4. Probar índice, tres lecciones y todas las demos si es posible.
5. Revisar 1440, 1024, 768 y 390 px.
6. Capturar pantallas reales en `docs/screenshots/`.

### Si se publica

1. No incluir credenciales.
2. No incluir node_modules.
3. Actualizar URLs reales.
4. Documentar estrategia de routing adoptada.
5. Comprobar recarga de rutas internas tras publicación.

## 11. Mensaje para el siguiente asistente

Trata este paquete como una base completa pero no verificada. La deuda principal no es de alcance, sino de validación. Prioriza compilación, corrección y evidencias antes de añadir nuevas funcionalidades.
