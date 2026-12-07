# Screenshot Perfect

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6f7dd5c7-fecf-4936-9982-08728d4da9db).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Publicar en GitHub Pages

El sitio se exporta como archivos estáticos y se publica con GitHub Actions
(`.github/workflows/deploy-pages.yml`), que corre solo al hacer push a `main`
o desde **Actions → Publicar en GitHub Pages → Run workflow**.

Antes del primer despliegue:

1. En GitHub, abre **Settings → Pages** y elige **Source: GitHub Actions**.
2. En `.github/workflows/deploy-pages.yml`, cambia `VITE_BASE_PATH` por el nombre
   real de tu repositorio: `/nombre-del-repo/`. Si el repositorio se llama
   `usuario.github.io`, usa `/`.
3. Haz push a `main`.

La carpeta que se publica es `.output/public`: su `index.html` ya sale renderizado
con el contenido, y las fotos y el CV viajan dentro del repositorio
(`src/assets/`), así que el sitio no depende de ningún servicio externo.

Para generarla en tu computadora:

```sh
PAGES_BUILD=1 VITE_BASE_PATH=/nombre-del-repo/ bun run build
```

Sin esas variables el proyecto se construye como siempre dentro de Lovable.
