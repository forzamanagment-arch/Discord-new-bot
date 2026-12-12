import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Discord-new-bot/',
  plugins: [react()],
});
