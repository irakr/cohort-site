# Cohort's site

The product page and the documentation for people using Cohort: Astro
with its Starlight theme, built to static pages and served by Cloudflare
as static files at riglabs.space. Nothing here is the Cohort app or its web app.

## Run it on your machine

Node is pinned in `.nvmrc`, newer than the app's (Astro asks for
22.23.4 or later), so switch to it first in this folder:

    nvm install        # once: installs the version .nvmrc names
    nvm use            # in every new terminal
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
| `src/components/` | The home page's diagrams and the download buttons. |
| `public/_redirects` | The short install lines, `/install.sh` and `/install.ps1`, and `/download/<file>`: redirects to the latest release. |

A page is added by writing it in `src/content/docs/` and naming it in the
sidebar in `astro.config.mjs`.

## Publishing

Every push to `main` is built and published by Cloudflare (Workers and
Pages, the `cohort-site` project), as static files alone: `wrangler.jsonc`
names `dist/` as the site, so `wrangler deploy` uploads it and changes
nothing. Its build settings:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Environment variable | `NODE_VERSION` = the version in `.nvmrc` |
