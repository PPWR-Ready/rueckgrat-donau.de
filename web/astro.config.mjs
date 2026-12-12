import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Statische Ausgabe: jede Seite ist fertiges HTML (lesbar ohne JavaScript).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://rueckgrat-donau.de',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Skripte als Dateien ausliefern, damit die Content-Security-Policy ohne 'unsafe-inline' auskommt.
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
