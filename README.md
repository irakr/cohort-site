# Cohort's site

The product page and the documentation for people using Cohort: Astro
with its Starlight theme, built to static pages and served by Cloudflare
Pages. Nothing here is the Cohort app or its web app.

## Run it on your machine

Node is pinned in `.nvmrc`.

    npm ci
    npm run dev        # http://localhost:4321, reloading as you edit
    npm run build      # the site, in dist/
    npm run preview    # dist/ served as it will be

## Where things are

| Path | What |
|---|---|
| `src/content/docs/` | Every page, in Markdown. `index.mdx` is the home page. |
| `astro.config.mjs` | The title, the sidebar, the look. |
| `src/styles/cohort.css` | Cohort's fonts and colours over Starlight's. |
| `public/_redirects` | The short install lines, `/install.sh` and `/install.ps1`, and `/download/<file>`: redirects to the latest release. |

A page is added by writing it in `src/content/docs/` and naming it in the
sidebar in `astro.config.mjs`.

## Publishing

Every push to `main` is built and published by Cloudflare Pages; a pull
request gets a preview address of its own. Its build settings: framework
Astro, build command `npm run build`, output `dist`, `NODE_VERSION` as in
`.nvmrc`.
