# mateussantos590.github.io
Portfólio pessoal de Mateus Telles: suporte em TI, dados e projetos em Python.

Site estático em um único `index.html` (sem build), publicado pelo GitHub Pages.
Versão em inglês: `https://mateussantos590.github.io/?lang=en`

## Como completar o site
- **Currículo:** `curriculo.pdf` é a versão pública, sem telefone. Para atualizar, substitua o arquivo mantendo o nome.
- **Foto:** `foto.jpg` (880x1100, 4:5, sem metadados), exibida no crachá do topo. Para trocar, substitua o arquivo mantendo o nome e a proporção.
- **Caso real:** a seção `#caso` resume a auditoria de TI publicada em `base-troubleshooting/casos-reais`. Os números (6 para 52 Mbps, 3 e 9 aparelhos, 3 minutos, 6 de 6 contas) vêm do case; se o case mudar, atualize os dois lugares.
- **Projetos:** os dois destaques usam material real: um trecho do guia KB-08 e o print do app em `img/projeto-sentimento.webp` (com `.jpg` de reserva). A faixa de números do topo usa a contagem de guias (32) e o total de horas dos certificados (158).
- **Certificados:** cada um é um `<article class="card cert">` na seção `#certificados`. A ordem no HTML é a ordem de prioridade, e `data-rank` (1, 2, 3...) precisa acompanhá-la, porque o seletor "Mais recentes" volta a ela pelo número. Os dois primeiros têm a classe `cert-feat` e o selo "Destaque". Para adicionar um certificado, copie um card e troque `id` (vira o link direto, ex.: `#cert-git-versao`), `data-rank`, `data-topics` (`dados`, `ia`, `python`, `git`, separados por espaço), `data-hours`, `data-platform`, a data em `<time datetime="AAAA-MM-DD">`, o título, a descrição, as competências e o link de verificação. Se a instituição valida por chave (como a FIAP), coloque `data-key` e a linha `.cert-key`. Use novas chaves `data-i18n` (`c8.d`, `c8.s`) com a tradução no objeto `EN`. Os totais e a contagem dos filtros são calculados sozinhos. Para um tema novo, adicione um botão `.chip` com o `data-f` correspondente.
- **Textos em inglês:** ficam no objeto `EN` dentro do `<script>` no fim do `index.html`.

## Segurança
O `index.html` tem uma Content-Security-Policy que só permite os scripts inline cujo hash está na política.
Se editar qualquer `<script>`, recalcule os hashes (sha256 em base64 do conteúdo do script) e atualize `script-src`, senão o script é bloqueado.

## Design
- As cores e fontes ficam só nos tokens do `:root`. As duas faixas escuras (`.band`) redefinem os mesmos tokens, então qualquer componente funciona dentro delas sem CSS extra.
- O design system (variáveis de cor clara e escura, estilos de texto e o componente Botão) também está num arquivo do Figma, com o nome CSS de cada token em "code syntax".

## Desempenho
- Fontes IBM Plex hospedadas em `fonts/` (licença SIL OFL 1.1 em `fonts/OFL.txt`), sem dependência do Google Fonts.
- Efeitos contínuos usam só `transform`/`opacity`; o JavaScript faz no máximo uma atualização visual por quadro, limitada a 60 fps.
- Modo leve automático (`html.lite`): ativado em aparelhos com pouca memória/CPU, com economia de dados ligada ou quando a página mede quadros lentos. Desliga o desfoque do menu, o brilho dos cards e a animação do título.
