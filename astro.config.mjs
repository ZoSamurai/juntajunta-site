// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * JuntaJunta — Astro SSG puro para GitHub Pages.
 *
 * - `build.format: 'file'` mantém as URLs históricas em `.html`
 *   (privacidade.html, termos.html, exclusao.html…) exigidas pelo Google Play Console.
 * - `/t/index.html` (fallback de deep link) e `/.well-known/assetlinks.json`
 *   são servidos byte a byte a partir de `public/`.
 */
export default defineConfig({
  site: 'https://zosamurai.github.io',
  base: '/juntajunta-site',
  trailingSlash: 'ignore',
  build: {
    format: 'file',
    assets: '_astro',
  },
  compressHTML: false,
  integrations: [
    sitemap({
      // Páginas de redirecionamento/deep link não devem ser indexadas.
      filter: (page) => !page.includes('/t/'),
      // Alinha as URLs do sitemap às URLs canônicas `.html` geradas por `build.format: 'file'`.
      serialize: (item) => {
        if (item.url.endsWith('/') || item.url.endsWith('.html')) return item;
        return { ...item, url: `${item.url}.html` };
      },
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
});
