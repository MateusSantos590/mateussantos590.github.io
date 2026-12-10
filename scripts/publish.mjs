// Pós-build: transforma dist/ num site estático completo e copia para a raiz (GitHub Pages).
// - pré-renderiza o React (HTML pronto antes do JavaScript, melhor LCP e SEO)
// - escreve a CSP (sem scripts nem <style> inline)
// - pré-carrega a fonte do título
// - copia os arquivos estáticos da raiz para dist/ (o Vercel publica dist/)
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const ssrEntry = resolve(root, 'dist-ssr', 'entry-server.js');
const STATIC = ['foto.jpg', 'curriculo.pdf', 'og-image.png', 'img', 'robots.txt', 'sitemap.xml', '.nojekyll'];

const fail = msg => {
  console.error(msg);
  process.exit(1);
};
if (!existsSync(resolve(dist, 'index.html'))) fail('dist/index.html não encontrado. Rode o build do cliente antes.');
if (!existsSync(ssrEntry)) fail('dist-ssr/entry-server.js não encontrado. Rode o build SSR antes.');

let html = readFileSync(resolve(dist, 'index.html'), 'utf8');
const assets = readdirSync(resolve(dist, 'assets'));

// 1) HTML pré-renderizado
const { render } = await import(pathToFileURL(ssrEntry).href);
const appHtml = await render();
if (!html.includes('<!--app-->')) fail('Marcador <!--app--> ausente em web/index.html.');
html = html.replace('<!--app-->', appHtml);

// 2) O HTML pré-renderizado não pode depender de scripts inline (a CSP bloqueia).
if (/<script(?![^>]*(type="module"|application\/ld\+json))/.test(html)) fail('O HTML pré-renderizado contém <script> inline.');

// 3) CSP. style-src-attr libera só atributos style (usados pelo React e pelos componentes);
//    <style> e <script> inline continuam bloqueados.
const csp = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "style-src-elem 'self'",
  "style-src-attr 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
  "require-trusted-types-for 'script'",
  "trusted-types 'none'",
  'upgrade-insecure-requests'
].join('; ');
if (!html.includes('<!--csp-->')) fail('Marcador <!--csp--> ausente em web/index.html.');
html = html.replace('<!--csp-->', `<meta http-equiv="Content-Security-Policy" content="${csp}" />`);

// 4) Pré-carrega a fonte do título (IBM Plex Mono 400)
const font = assets.find(f => /^ibm-plex-mono-400-latin-.*\.woff2$/.test(f));
html = html.replace(
  '<!--font-preload-->',
  font ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />` : ''
);

writeFileSync(resolve(dist, 'index.html'), html);

// 5) dist/ completo (Vercel) e raiz atualizada (GitHub Pages)
for (const item of STATIC) {
  const from = resolve(root, item);
  if (existsSync(from)) cpSync(from, resolve(dist, item), { recursive: true });
}
rmSync(resolve(root, 'assets'), { recursive: true, force: true });
cpSync(resolve(dist, 'assets'), resolve(root, 'assets'), { recursive: true });
cpSync(resolve(dist, 'index.html'), resolve(root, 'index.html'));
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });

console.log(`Publicado: HTML pré-renderizado (${(appHtml.length / 1024).toFixed(1)} KB) e CSP sem 'unsafe-inline' para scripts e <style>.`);
