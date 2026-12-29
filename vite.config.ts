import { defineConfig } from 'vite';

// User site at https://m-mounesi.github.io/ : served from the domain root.
export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
