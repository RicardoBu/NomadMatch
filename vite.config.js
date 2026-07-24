import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

  ],
  define: {
    // Define 'global' como 'window' no browser
    global: 'window',
  },
  resolve: {
    alias: {
      // Define o @/ para apontar para a tua pasta de código
      '@': path.resolve(__dirname, './src/js'),
    },
  },
});