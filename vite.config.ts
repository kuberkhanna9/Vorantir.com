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
  },
}));
