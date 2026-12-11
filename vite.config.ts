import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work both on Vercel (root) and on GitHub Pages (/<repo>/).
export default defineConfig({
  plugins: [react()],
  base: './',
});
