import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/Naruto-Storm-2-DEMO/',
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./")
    }
  }
});
