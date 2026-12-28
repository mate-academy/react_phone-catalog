import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { staticRoutes } from './vite.static-routes';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/react_phone-catalog/',
  plugins: [react(), staticRoutes()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/test/setup.ts'],
  },
});
