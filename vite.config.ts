import { defineConfig } from 'vite';
import pandacss from '@pandacss/vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [pandacss({ transform: true }), react()],
});
