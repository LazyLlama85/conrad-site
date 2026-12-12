import { defineConfig } from 'astro/config';
import { site } from './site.config.ts';

// SITE_URL / BASE_PATH env vars (set by the GitHub Pages workflow) override site.config.ts.
const base = process.env.BASE_PATH ?? site.basePath ?? '/';

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL ?? site.siteUrl,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
