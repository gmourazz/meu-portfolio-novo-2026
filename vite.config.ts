import { defineConfig, type Plugin } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';
import { renderHead } from './scripts/seo-head.mjs';

/** Troca <!--seo-head--> pelo bloco de SEO da home (dev e build). As outras rotas são geradas no postbuild. */
const seoHead = (): Plugin => ({
  name: 'seo-head',
  transformIndexHtml: html => html.replace('<!--seo-head-->', renderHead('/', 'pt')),
});

// Mesmo valor nos dois builds (navegador e pré-renderização): o scripts/build.mjs passa BUILD_TIME.
const BUILD_TIME = Number(process.env.BUILD_TIME) || Date.now();

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), seoHead()],
  define: { __BUILD_TIME__: String(BUILD_TIME) },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  build: {
    target: 'ES2020',
    reportCompressedSize: true,
    // No build de pré-renderização as dependências ficam de fora (node_modules), então não há o que separar.
    rollupOptions: isSsrBuild ? {} : {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router'],
          'vendor-lucide': ['lucide-react'],
        },
      },
    },
  },
}));
