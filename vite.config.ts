import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/react_phone-catalog/',
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "src/styles/utils/globalColors.scss" as *;
          @use "src/styles/utils/globalTextStyles.scss" as *;
          @use "src/styles/utils/globalVariables.scss" as *;
          @use "src/styles/utils/mixins.scss" as *;
          @use "src/styles/utils/utilStyles" as *;
        `,
      },
    },
  },
});
