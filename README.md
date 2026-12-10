# SAN JUAN | Gestión de Lotería

Proyecto académico para la asignatura **Desarrollo de Aplicaciones en Red** del Grado en Ingeniería Informática de UNIR. Implementa una aplicación Angular que simultáneamente:

1. Simula la gestión de una campaña de lotería de Navidad.
2. Sirve como tutorial navegable y progresivo de Angular.
3. Demuestra el uso real de componentes, servicios, Signals, Reactive Forms, Router, HttpClient, JSON y LocalStorage.

> **Aviso funcional:** proyecto académico. Datos simulados. No permite realizar compras reales de lotería ni operaciones económicas.

## Estado importante de este paquete

Este paquete contiene el código fuente completo, datos ficticios, pruebas y documentación. Sin embargo, **no incluye `node_modules`, build de producción ni `package-lock.json` verificados** porque la red del entorno no permitía acceso directo a npm público y no se autorizó usar el mirror interno disponible.

Por tanto, antes de validar o publicar el proyecto es imprescindible ejecutar en un equipo con acceso normal a npm:

```bash
npm install
npm ci
npm test
npm run build
```

`npm install` generará el `package-lock.json` inicial. Después debe revisarse y commitearse ese archivo para que `npm ci` sea reproducible. Consulta `KNOWN_ISSUES.md` y `HANDOVER.md` antes de continuar.

## Tecnologías

- Angular `^19.2.14` (versión objetivo declarada en `package.json`, no instalada en este entorno).
- Angular CLI `^19.2.15` (versión objetivo declarada).
- TypeScript `~5.7.3` (versión objetivo declarada).
- Node.js observado en el entorno de creación: `v20.18.1`.
- npm observado en el entorno de creación: `10.8.2`.
- Bootstrap `^5.3.3`.
- Bootstrap Icons `^1.11.3`.
- RxJS `~7.8.1`.
- Zone.js `~0.15.0`.
- Vitest `^2.1.9` para pruebas de reglas de negocio.

Las versiones finales instaladas deben confirmarse después de generar `package-lock.json`.

## Prerrequisitos

- Node.js 20.x compatible con Angular 19. Angular 19 acepta Node.js `^18.19.1`, `^20.11.1` o superior compatible; no obstante, conviene verificar la matriz oficial antes de actualizar.
- npm 10.x.
- Navegador moderno.
- Acceso a npm o a un mirror autorizado por quien continúe el proyecto fuera de este entorno.

## Instalación prevista

```bash
npm install
npm ci
```

La primera ejecución de `npm install` creará `package-lock.json`. No incluyas credenciales ni configuraciones de registry privadas en el proyecto. Si npm queda configurado globalmente en tu equipo con un mirror, revisa que el lockfile no incorpore URLs internas antes de compartirlo.

## Ejecución local prevista

```bash
npm start
```

El script ejecuta:

```bash
ng serve --host 0.0.0.0
```

Angular CLI mostrará el puerto local, habitualmente `http://localhost:4200`.

## Compilación prevista

```bash
npm run build
```

El resultado se generará en:

```text
dist/san-juan-loteria-angular/
```

No está incluido en este ZIP porque no pudo generarse de forma verificada.

## Pruebas previstas

```bash
npm test
```

El script ejecuta Vitest sobre `tests/lottery-engine.spec.ts`. Las pruebas cubren reglas críticas del dominio, pero **no han podido ejecutarse en el entorno de creación** por la ausencia de dependencias. El estado real se documenta en `TEST_REPORT.md` y `PROJECT_STATUS.json`.

## Estructura principal

```text
src/
  app/
    core/
      models/          # Interfaces y tipos del dominio y del tutorial
      services/        # Motor de negocio, store reactivo y servicio de tutorial
    shared/
      components/      # KPI, estados, progreso, décimos y bloques de código
    features/
      home/            # Página de inicio
      dashboard/       # Panel de indicadores
      campaign/        # Consulta y edición de campaña
      sellers/         # Gestión de vendedores
      lottery-series/  # Series, décimos y asignaciones
      sales/           # Registro y reversión de ventas simuladas
      returns/         # Devoluciones y reasignaciones
      seller-portal/   # Vista simplificada del vendedor
      operations/      # Historial de operaciones
      tutorial/        # Índice, lecciones y demostraciones
    app.routes.ts
    app.config.ts
  assets/
    data/              # JSON ficticios y contenido de lecciones
    branding/          # Logotipo provisional SVG
tests/                 # Pruebas Vitest del motor de negocio
docs/                  # Documentación académica y técnica
```

## Datos simulados

- Campaña: Lotería de Navidad 2026, número 85812, administración de referencia El Botijo.
- 60 series × 10 décimos = 600 décimos.
- Precio base: 20 €.
- Precio de venta simulado: 23 €.
- Recargo: 3 €.
- Vendedores ficticios en `src/assets/data/sellers.json`.

La persistencia se realiza en LocalStorage. La acción **Reiniciar demo** del panel restaura los datos iniciales previa confirmación.

## Arquitectura resumida

- `lottery-engine.ts`: funciones puras para generación, asignación, ventas, devoluciones, métricas y validación.
- `lottery-store.service.ts`: fachada Angular con Signals, computed, HttpClient y LocalStorage.
- Componentes compartidos presentacionales: tarjetas KPI, estado, progreso, décimo y bloques de código.
- Pantallas por funcionalidad bajo `features`.
- Tutorial cargado desde `src/assets/data/tutorial/lessons.json`.

Más detalle en `ARCHITECTURE.md`.

## Sustitución del logotipo provisional

El archivo `src/assets/branding/logo-provisional.svg` es una identidad tipográfica provisional. Para sustituirlo:

1. Sustituir el SVG por el recurso autorizado, preferiblemente vectorial.
2. Mantener dimensiones aproximadas de 180×48 px o ajustar CSS.
3. Revisar contraste sobre fondo verde `#173F35`.
4. Actualizar texto alternativo si cambia el contenido.
5. Verificar que no se usa ningún escudo oficial sin autorización.

## Publicación posterior

No se ha publicado el proyecto ni se han creado repositorios remotos. Las URL pendientes usan los marcadores:

- `GITHUB_REPOSITORY_URL_PENDING`
- `GITHUB_PAGES_URL_PENDING`

Consulta `DEPLOYMENT.md` para los pasos de publicación posterior en GitHub Pages.

## Documentación incluida

- `REQUIREMENTS.md`
- `ARCHITECTURE.md`
- `RUBRIC_TRACEABILITY.md`
- `TEST_REPORT.md`
- `DEPLOYMENT.md`
- `AI_USAGE.md`
- `KNOWN_ISSUES.md`
- `CHANGELOG.md`
- `HANDOVER.md`
- `PROJECT_STATUS.json`
- `docs/academic/memoria-academica.md`

## Uso de inteligencia artificial

El proyecto ha sido generado parcialmente con asistencia de IA conforme a las instrucciones de la actividad. La declaración transparente y las validaciones pendientes se encuentran en `AI_USAGE.md` y en el borrador de memoria académica.
