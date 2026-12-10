// Prerender (build SSR): imports diretos, para o HTML sair completo e sem scripts inline.
// O vite.config.js troca './sections/registry' por este arquivo só no build SSR.
export { default as Projects } from './Projects';
export { default as About } from './About';
export { default as Stack } from './Stack';
export { default as Contact } from './Contact';
export { default as Footer } from './Footer';
