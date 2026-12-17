import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import { inquiryMiddleware } from './server/inquiry.js';

export default defineConfig(({ mode }) => ({
  plugins: [{
    name: 'local-inquiry-api',
    configureServer(server) {
      server.middlewares.use(inquiryMiddleware({ ...process.env, ...loadEnv(mode, process.cwd(), '') }));
    },
  }],
  server: {
    port: 3000,
    open: false,
  },
  build: {
    target: 'esnext',
    assetsInlineLimit: 0, // Keep artwork files separate for inspection and caching
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        notFound: resolve(__dirname, '404.html'),
        insights: resolve(__dirname, 'insights/index.html'),
      },
    },
  },
}));
