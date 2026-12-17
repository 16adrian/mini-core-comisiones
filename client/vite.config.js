import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // En desarrollo, lo que empiece con /api se envía al servidor de Express.
  server: { proxy: { '/api': 'http://localhost:4000' } },
});
