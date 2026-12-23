import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "${path.resolve(__dirname, 'src/styles/variables').replace(/\\/g, '/')}" as *;
          @use "${path.resolve(__dirname, 'src/styles/mixins').replace(/\\/g, '/')}" as *;
        `,
      },
    },
  },
});
