import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    open: false,
  },
  build: {
    target: 'esnext',
    assetsInlineLimit: 0, // Keep artwork files separate for inspection and caching
  },
});
