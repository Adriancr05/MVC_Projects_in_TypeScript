import { defineConfig } from 'vite';

/**
 * Vite configuration for Lissajous Curve.
 * The base path matches the folder this app is published to on GitHub Pages.
 */
export default defineConfig({
  base: '/MVC_Projects_in_TypeScript/lissajous-curve/',
  server: {
    open: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // mathjs alone is ~700 kB, so the default 500 kB warning is not useful here.
    chunkSizeWarningLimit: 1024,
    rollupOptions: {
      input: {
        index: './index.html',
        diagram: './diagram.html',
      },
    },
  },
});
