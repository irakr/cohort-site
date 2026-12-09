// Cohort's public site: the product page and the documentation for people
// using Cohort (site-plan.md in the Cohort workspace). Astro, built to
// static pages and served by Cloudflare at riglabs.space; the docs' search
// is Pagefind's index, made after the build (package.json).
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The address the site is served at: its canonical links and sitemap.
  site: 'https://riglabs.space',
  integrations: [mdx(), sitemap()],
  markdown: {
    // Code in both palettes at once; site.css shows the page's.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
