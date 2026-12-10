# mateussantos590.github.io
Portfólio pessoal de Mateus Telles: análise de dados e BI, suporte de TI e automação.

React 19 + Vite. O código-fonte fica em `web/`; o GitHub Pages publica a raiz do repositório e o Vercel publica `dist/` (prévias de pull request).

## Como trabalhar
```bash
npm install
npm run dev      # servidor local
npm run lint
npm run build    # build do cliente + build SSR + pré-renderização (scripts/publish.mjs)
```
Depois do `npm run build`, faça commit do `index.html` e da pasta `assets/` da raiz: são eles que o Pages serve.

## Como o build funciona
1. `vite build` gera o cliente em `dist/`.
2. `vite build --ssr src/entry-server.jsx` gera uma versão do app para Node em `dist-ssr/`.
3. `scripts/publish.mjs` renderiza o app em HTML estático (`<!--app-->`), escreve a CSP (`<!--csp-->`), pré-carrega a fonte do título, copia os arquivos estáticos para `dist/` e atualiza a raiz.

No navegador, `web/src/main.jsx` faz `hydrateRoot` sobre esse HTML: o conteúdo aparece antes do JavaScript carregar.

As seções abaixo da dobra são `lazy` no cliente (`sections/registry.js`). No build SSR um alias do Vite troca esse arquivo por `sections/registry.server.js`, com imports estáticos, para que o HTML saia completo e sem scripts inline.

## Onde mudar cada coisa
- **Textos, projetos, certificados e links:** `web/src/data/content.js`. Tudo o que aparece no site sai dali.
- **Cores, fontes e espaçamentos:** tokens em `web/src/styles/tokens.css` (`--bg-*`, `--text-*`, `--accent-*`, `--font-*`).
- **Arquivos estáticos na raiz:** `foto.jpg`, `curriculo.pdf` (versão pública, sem telefone), `og-image.png`, `robots.txt`, `sitemap.xml`, `.nojekyll` e `img/` (foto em 160/440 px e captura do projeto em 640/960/1200 px, em AVIF e WebP). Um arquivo novo na raiz precisa entrar na lista `STATIC` de `scripts/publish.mjs` para ir ao Vercel.
- **Fontes:** IBM Plex em `web/src/assets/fonts/` (licença SIL OFL 1.1 em `OFL.txt`).

## Componentes React Bits
`web/src/components/reactbits/` tem `Dock`, `CurvedLoop` e `Crosshair` do repositório oficial (MIT). A aparência é ajustada por props e variáveis CSS nos componentes que os usam. Única mudança no código deles: o `<style>` que o Crosshair injetava virou a regra `.crosshair-cursor-hidden` em `global.css`, por causa da CSP.

## Segurança
- **CSP (meta, escrita no build):** `script-src 'self'`, sem `<style>` inline, Trusted Types obrigatório (`require-trusted-types-for 'script'`), `object-src`, `base-uri` e `form-action` bloqueados. O build falha se o HTML pré-renderizado tiver um `<script>` inline.
- **Cabeçalhos no Vercel (`vercel.json`):** `frame-ancestors 'none'`, HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP e CORP. O GitHub Pages não permite cabeçalhos próprios; lá vale só a CSP do meta.
- Links externos com `target="_blank"` usam `rel="noopener noreferrer"`. Não há chaves de API nem conteúdo vindo de usuário.

## Desempenho
- HTML pré-renderizado: no Lighthouse mobile o LCP caiu de 3,4 s para 1,2 s (nota 92 → 100).
- Só `transform` e `opacity` são animados. A revelação no scroll usa `animation-timeline: view()` (sem JavaScript) e desliga com `prefers-reduced-motion`.
- O Crosshair só é baixado e montado com mouse ou trackpad (`pointer: fine`), e o canvas cobre apenas o Hero e a grade de projetos.
- Imagens responsivas (`srcset` + `sizes`) e `/assets/` com cache imutável de 1 ano no Vercel.
