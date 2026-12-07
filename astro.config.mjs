// Cohort's public site: the product page and the documentation for people
// using Cohort (site-plan.md in the Cohort workspace). Astro with Starlight,
// built to static pages and served by Cloudflare at riglabs.space.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  // The address the site is served at: its canonical links and sitemap.
  site: 'https://riglabs.space',
  integrations: [
    starlight({
      title: 'Cohort',
      description: 'Share what is on your machines with the people you work with, under masks you choose.',
      logo: { src: './src/assets/cohort-mark.svg' },
      favicon: '/favicon.svg',
      // Cohort's face and palette over Starlight's own (src/styles/cohort.css).
      customCss: ['@fontsource-variable/inter', './src/styles/cohort.css'],
      social: [
        { icon: 'github', label: 'Releases', href: 'https://github.com/irakr/cohort-release/releases/latest' },
      ],
      sidebar: [
        {
          label: 'Get started',
          items: [
            { label: 'Install', slug: 'install' },
          ],
        },
      ],
    }),
  ],
});
