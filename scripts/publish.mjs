// Copia o build (dist/) para a raiz do repositório, que é o que o GitHub Pages publica.
// Só mexe em index.html e assets/: foto, currículo, imagens e og-image ficam onde estão.
import { cpSync, existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');

if (!existsSync(resolve(dist, 'index.html'))) {
  console.error('dist/index.html não encontrado. Rode o build antes.');
  process.exit(1);
}

rmSync(resolve(root, 'assets'), { recursive: true, force: true });
cpSync(resolve(dist, 'assets'), resolve(root, 'assets'), { recursive: true });
cpSync(resolve(dist, 'index.html'), resolve(root, 'index.html'));
console.log('Publicado: index.html e assets/ na raiz.');
