import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repoRoot = resolve(import.meta.dirname);

// O GitHub Pages publica a raiz do repositório. O código-fonte fica em web/.
// 1) build do cliente em dist/  2) build SSR em dist-ssr/ (só para gerar o HTML)
// 3) scripts/publish.mjs pré-renderiza, embute o CSS, escreve a CSP e copia para a raiz.
export default defineConfig(({ command, isSsrBuild }) => ({
  root: resolve(repoRoot, 'web'),
  base: '/',
  plugins: [react()],
  resolve: {
    alias: isSsrBuild
      ? [{ find: /^\.\/sections\/registry$/, replacement: resolve(repoRoot, 'web/src/sections/registry.server.js') }]
      : []
  },
  // Em dev, os arquivos estáticos da raiz (foto.jpg, img/, curriculo.pdf...) são servidos como public.
  publicDir: command === 'serve' ? repoRoot : false,
  build: isSsrBuild
    ? { outDir: resolve(repoRoot, 'dist-ssr'), emptyOutDir: true, target: 'node22' }
    : {
        outDir: resolve(repoRoot, 'dist'),
        emptyOutDir: true,
        assetsDir: 'assets',
        target: 'es2020',
        cssCodeSplit: true,
        modulePreload: { polyfill: false }
      }
}));
