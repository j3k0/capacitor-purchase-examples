import { defineConfig } from 'vite';

export default defineConfig({
  root: './src',
  publicDir: '../public',
  // JSX without @vitejs/plugin-react (keeps the example dependency-light)
  esbuild: { jsx: 'automatic' },
  resolve: {
    // cdv-purchase-react-ui is linked from the monorepo: make sure it uses
    // the app's single copy of React and Capacitor.
    dedupe: ['react', 'react-dom', '@capacitor/core'],
  },
  build: {
    outDir: '../dist',
    minify: false,
    emptyOutDir: true,
  },
});
