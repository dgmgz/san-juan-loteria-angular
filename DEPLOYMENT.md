# Preparación para despliegue en GitHub Pages

## Estado actual

El proyecto **no ha sido publicado**. No se ha creado repositorio remoto, no se ha ejecutado CI/CD y no se ha desplegado en GitHub Pages.

Marcadores pendientes:

- `GITHUB_REPOSITORY_URL_PENDING`
- `GITHUB_PAGES_URL_PENDING`

## Prerrequisitos antes de publicar

1. Disponer de un entorno con acceso autorizado a npm.
2. Instalar dependencias y generar lockfile:

   ```bash
   npm install
   npm ci
   ```

3. Ejecutar pruebas y corregir errores:

   ```bash
   npm test
   ```

4. Compilar:

   ```bash
   npm run build
   ```

5. Revisar manualmente la aplicación local.
6. Sustituir el logotipo provisional si se dispone del recurso autorizado.
7. Completar datos personales y URLs en la memoria.

## Creación posterior del repositorio

El siguiente asistente o el estudiante deberá crear el repositorio manualmente o mediante una herramienta autorizada. Nombre sugerido:

```text
san-juan-loteria-angular
```

No se debe asumir que este nombre esté disponible ni hardcodear un usuario concreto hasta decidir la cuenta de publicación.

## Consideración de rutas en GitHub Pages

GitHub Pages sirve proyectos de usuario u organización habitualmente bajo una subruta:

```text
https://USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/
```

La aplicación Angular debe generarse con un base href acorde. Ejemplo posterior:

```bash
ng build --configuration production --base-href /NOMBRE-DEL-REPOSITORIO/
```

Angular Router usa URLs limpias. GitHub Pages no ofrece reescritura SPA completa. Hay dos estrategias:

### Opción recomendada para revisión rápida: hash routing

Cambiar la configuración del router para usar `HashLocationStrategy` o `withHashLocation()` según la API exacta de Angular 19. Ventaja: recargar rutas internas funciona en hosting estático simple. Coste: las URLs incluyen `#`.

### Alternativa: copia de `index.html` como `404.html`

Tras compilar, copiar el `index.html` generado a `404.html` dentro del artefacto publicado. GitHub Pages servirá ese contenido en rutas desconocidas y Angular Router podrá resolverlas. Debe probarse cuidadosamente.

La decisión final no se ha aplicado porque el despliegue no se ejecutó y debe ser validada por el siguiente asistente.

## Publicación manual orientativa

Una vez verificado:

```bash
git init
git add .
git commit -m "Proyecto académico San Juan Angular"
git branch -M main
git remote add origin GITHUB_REPOSITORY_URL_PENDING
git push -u origin main
```

Después, elegir una vía de publicación:

### Opción A: carpeta `docs/` de la rama principal

1. Compilar con base href correcto.
2. Copiar contenido del build a una carpeta `docs/` preparada para publicación.
3. Commit y push.
4. Activar GitHub Pages en Settings → Pages → Deploy from branch → main → `/docs`.

### Opción B: rama `gh-pages`

1. Compilar con base href correcto.
2. Publicar el contenido del build en la raíz de la rama `gh-pages`.
3. Activar GitHub Pages para esa rama.

### Opción C: GitHub Actions

Puede configurarse un workflow posteriormente. No se incluye una automatización ejecutada ni validada. Si se añade, debe usar versiones oficiales revisadas y permisos mínimos.

## Verificación posterior obligatoria

- Abrir la URL publicada.
- Recargar rutas internas.
- Comprobar carga de `assets/data/*.json` y lecciones.
- Comprobar imágenes e iconos.
- Probar persistencia y reinicio.
- Revisar consola del navegador.
- Comprobar responsive.
- Actualizar memoria con URL real.

## No publicar

- `node_modules`.
- Credenciales o tokens.
- Configuraciones de registry internas.
- Datos personales reales.
- Logs sensibles.
