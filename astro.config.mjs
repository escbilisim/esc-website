import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://escbilisim.com',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
