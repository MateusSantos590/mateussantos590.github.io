# mateussantos590.github.io
Portfólio pessoal de Mateus Telles: análise de dados e BI, suporte de TI e automação.

React 19 + Vite. O código-fonte fica em `web/`; o GitHub Pages publica a raiz do repositório.

## Como trabalhar
```bash
npm install
npm run dev      # servidor local
npm run lint
npm run build    # gera dist/ e copia index.html + assets/ para a raiz
```
Depois do `npm run build`, faça commit do `index.html` e da pasta `assets/` da raiz: são eles que o Pages serve.

## Onde mudar cada coisa
- **Textos, projetos, certificados e links:** `web/src/data/content.js`. Tudo o que aparece no site sai dali.
- **Cores, fontes e espaçamentos:** tokens em `web/src/styles/tokens.css` (`--bg-*`, `--text-*`, `--accent-*`, `--font-*`).
- **Arquivos estáticos na raiz:** `foto.jpg`, `curriculo.pdf` (versão pública, sem telefone), `og-image.png` e `img/` (inclui `foto-440/880` em WebP e AVIF).
- **Fontes:** IBM Plex em `web/src/assets/fonts/` (licença SIL OFL 1.1 em `OFL.txt`).

## Componentes React Bits
`web/src/components/reactbits/` tem `Dock`, `CurvedLoop` e `Crosshair` como vieram do repositório oficial (MIT). Só a aparência é ajustada, por props e variáveis CSS, nos componentes que os usam.

## Desempenho e segurança
- Só `transform` e `opacity` são animados. A revelação no scroll usa `animation-timeline: view()` (sem JavaScript) e desliga com `prefers-reduced-motion`.
- Seções abaixo da dobra são carregadas sob demanda, com altura reservada.
- O Crosshair só é montado com mouse ou trackpad (`pointer: fine`), e o canvas cobre apenas o Hero e a grade de projetos.
- A Content-Security-Policy no `web/index.html` só aceita scripts do próprio domínio (`script-src 'self'`).
