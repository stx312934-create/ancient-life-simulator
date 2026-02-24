import { defineConfig } from 'vite';

export default defineConfig({
  base: '/ancient-life-simulator/',
  root: '.',
  server: {
    port: 3000,
    open: true
  }
});
