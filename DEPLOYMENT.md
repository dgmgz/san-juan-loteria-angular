# Preparación para despliegue en GitHub Pages

## Estado actual

El proyecto **no ha sido publicado** y no existe remoto. Está preparado con hash routing y `.github/workflows/pages.yml`; el build bajo `/san-juan-loteria-angular/` se verificó localmente.

URLs autorizadas:

- <https://github.com/dgmgz/san-juan-loteria-angular>
- <https://dgmgz.github.io/san-juan-loteria-angular/>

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
https://dgmgz.github.io/san-juan-loteria-angular/
```

La aplicación Angular debe generarse con un base href acorde. Ejemplo posterior:

```bash
ng build --configuration production --base-href /san-juan-loteria-angular/
```

Angular Router usa `withHashLocation()`. GitHub Pages puede recargar cualquier pantalla porque la ruta queda después de `#` y el servidor solo recibe la URL raíz.

La decisión ya está aplicada y validada localmente. El coste aceptado es que las URLs visibles contienen `#`.

## Publicación manual orientativa

Una vez verificado:

```bash
git init
git add .
git commit -m "Proyecto académico San Juan Angular"
git branch -M main
git remote add origin https://github.com/dgmgz/san-juan-loteria-angular.git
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

### Opción recomendada: GitHub Actions

El workflow incluido usa Node 22, `npm ci`, `npm test`, build con la subruta derivada del repositorio y las acciones oficiales de Pages. Tras crear el remoto con autorización, hacer push y seleccionar **GitHub Actions** como fuente de Pages.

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
