import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://absigg.netlify.app',
  integrations: [],
  build: {
    inlineStylesheets: 'auto'
  },
  vite: {
    build: {
      cssMinify: true
    }
  }
});
