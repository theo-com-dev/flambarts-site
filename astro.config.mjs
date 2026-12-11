import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build
export default defineConfig({
  // URL publique du site (à passer sur le vrai domaine quand il sera acheté).
  site: 'https://lesflambarts.fr',
  output: 'static',
  integrations: [
    sitemap({
      // On n'indexe pas la page de remerciement ni l'espace membres.
      filter: (page) => !page.includes('/merci') && !page.includes('/admin'),
    }),
  ],
});
