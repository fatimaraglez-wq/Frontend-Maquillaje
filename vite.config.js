
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

// Configura Vite para correr el frontend en el puerto 3001
export default defineConfig({
  plugins: [preact()],
  base: '/Frontend-Maquillaje/',
  server: {
    port: 3001,
  },
});

