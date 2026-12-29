import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The deal microservice (Spring Boot) runs on :8080 and the calculator on :8000.
// During development Vite proxies /deal to the deal service, so the browser
// never hits CORS (the Spring service has no global CORS configuration).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    proxy: {
      '/deal': {
        target: process.env.VITE_PROXY_TARGET ?? 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 4173,
  },
});
