import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { REDIRECTS } from './src/data/redirects';
import { SITE } from './src/data/site';

export default defineConfig({
  site: SITE.url,
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        return path !== '/404' && !(path in REDIRECTS);
      },
    }),
  ],
  prefetch: {
    prefetchAll: true,
  },
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  redirects: REDIRECTS,
});
