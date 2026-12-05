import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import siteUrlPlugin from './site-url-plugin.js';

export default defineConfig({
  plugins: [react(), siteUrlPlugin()],
  build: {
    target: 'es2018',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
