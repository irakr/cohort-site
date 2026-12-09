# Cohort's site

The product page and the documentation for people using Cohort: Astro,
built to static pages in a layout of our own and served by Cloudflare as
static files at riglabs.space. Nothing here is the Cohort app or its web app.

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
| `src/pages/index.astro` | The product page: a section per thing Cohort does, each playing its scene once as it is reached (its script at the foot). |
| `src/styles/landing.css` | The product page's own look: night ground, matte glass, a tone per section, Space Grotesk headlines. |
| `src/pages/docs/` | The docs: `index.astro` the Overview at `/docs/`, `[...slug].astro` each page at `/docs/<name>/`. |
| `src/content/docs/` | Every docs page, in Markdown (MDX where it needs a component). |
| `src/docsNav.ts` | The docs' groups and their pages, in order. A page listed appears in the sidebar, the Overview and the product page's links only once its file exists. |
| `src/layouts/` | A docs page's frame (`DocsLayout.astro`) inside every docs page's head, bar and footer (`Base.astro`). |
| `src/components/` | The docs' bar, footer and search, the download buttons, the docs links' icons. |
| `src/components/shots/` | The app's pictures: each drawn at a real window's size and scaled to fit (`Fit.astro`). Every name in them is made up. |
| `src/styles/site.css` | The docs' look: Cohort's tokens in both palettes. |
| `public/_redirects` | The short install lines, `/install.sh` and `/install.ps1`, `/download/<file>` and `/releases`: redirects to the latest release. The old `/install/` to `/docs/install/`. |

A docs page is added by writing it in `src/content/docs/` (a `title` and a
`description` at its head); it is already named in `src/docsNav.ts`, or is
named there. Search is Pagefind's index of the docs pages, made after the
build (`npm run build`), so it works in a built site and `npm run preview`,
not in `npm run dev`.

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
