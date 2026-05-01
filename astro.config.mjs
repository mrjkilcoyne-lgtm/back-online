import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://back.canzuk.com',
  // PLACEHOLDER: confirm final domain (back.canzuk.com vs back-online.com vs etc.)
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  prefetch: true,
});
