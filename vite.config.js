import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repoRoot = resolve(import.meta.dirname);

// O GitHub Pages publica a raiz do repositório. O código-fonte fica em web/,
// o build sai em dist/ e scripts/publish.mjs copia index.html + assets/ para a raiz.
export default defineConfig(({ command }) => ({
  root: resolve(repoRoot, 'web'),
  base: '/',
  plugins: [react()],
  // Em dev, os arquivos estáticos da raiz (foto.jpg, fonts/, img/...) são servidos como public.
  publicDir: command === 'serve' ? repoRoot : false,
  build: {
    outDir: resolve(repoRoot, 'dist'),
    emptyOutDir: true,
    assetsDir: 'assets',
    target: 'es2020',
    cssCodeSplit: true,
    modulePreload: { polyfill: false }
  }
}));
