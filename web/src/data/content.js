// Conteúdo real do portfólio. Tudo aqui veio do site anterior ou dos repositórios públicos.
// Para atualizar textos, links ou números, edite só este arquivo.

export const PROFILE = {
  name: 'Mateus Santos Telles',
  short: 'Mateus Telles',
  initials: 'MT',
  role: 'Suporte em TI, Help Desk N1, dados e BI',
  email: 'mateussantos147854@gmail.com',
  github: 'https://github.com/MateusSantos590',
  repos: 'https://github.com/MateusSantos590?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/mateusantostelles/',
  cv: '/curriculo.pdf',
  cvName: 'Curriculo_Mateus_Santos_Telles.pdf',
  facts: [
    { k: 'Status', v: 'Disponível para estágio e júnior', hl: true },
    { k: 'Formato', v: 'Presencial, híbrido ou remoto' },
    { k: 'Local', v: 'São Paulo, SP' },
    { k: 'Formação', v: 'ADS na UNG, conclusão em 2027' }
  ]
};

export const PROOF = [
  { n: '7/7', label: 'problemas resolvidos e testados num caso real' },
  { n: '32', label: 'guias de troubleshooting publicados no GitHub' },
  { n: '158', unit: 'h', label: 'de cursos com certificado verificável' },
  { n: '5', label: 'pequenos negócios atendidos como freelancer' }
];

export const TOOLS = ['Python', 'SQL', 'Power BI', 'Excel', 'n8n', 'Git'];

export const PILLARS = 'Análise de Dados ✦ Business Intelligence ✦ Python & SQL ✦ Automação & Web';

export const METHOD = [
  { t: 'Ouvir', p: 'Entendo o problema com as palavras de quem relata, antes de pensar na solução.' },
  { t: 'Reproduzir', p: 'Repito o erro para confirmar o que está acontecendo de verdade.' },
  { t: 'Isolar', p: 'Testo uma hipótese por vez até encontrar a causa.' },
  { t: 'Resolver', p: 'Aplico a correção e confirmo com o usuário que tudo voltou a funcionar.' },
  { t: 'Documentar', p: 'Registro causa e solução para que o próximo atendimento seja mais rápido.' }
];

const CASE_URL = 'https://mateussantos590.github.io/base-troubleshooting/casos-reais/auditoria-barbearia/';

export const FEATURED = [
  {
    id: 'barbearia',
    num: '01',
    cat: 'Suporte de TI · Caso real',
    title: 'Auditoria de TI numa barbearia',
    problem: 'Negócio de 4 pessoas, nenhuma de TI: Wi-Fi fraco, mesma senha em tudo, câmeras abertas para a internet e nenhuma cópia dos dados.',
    solution: 'Duas visitas, 10 horas. Roteador reposicionado, três redes separadas, verificação em duas etapas, backup diário na nuvem e semanal em pendrive.',
    result: 'Sete falhas corrigidas, cada uma testada na frente do dono. Cliente anônimo, com publicação autorizada por escrito.',
    stack: ['Redes', 'Segurança', 'Backup', 'CIS Controls v8', 'NIST CSF 2.0'],
    metrics: [
      { n: '6→52', unit: 'Mbps', label: 'internet no fundo da loja' },
      { n: '3', unit: 'min', label: 'para recuperar um arquivo apagado' },
      { n: '9', unit: '', label: 'aparelhos na rede (o dono citou 3)' },
      { n: '6/6', unit: '', label: 'contas críticas com 2 etapas' }
    ],
    links: [
      { label: 'Ler o case completo', href: CASE_URL, primary: true },
      { label: 'Documentos no GitHub', href: 'https://github.com/MateusSantos590/base-troubleshooting/tree/main/casos-reais/auditoria-barbearia' }
    ]
  },
  {
    id: 'troubleshooting',
    num: '02',
    cat: 'Suporte de TI · Documentação',
    title: 'Base de troubleshooting N1',
    problem: 'No Help Desk, o mesmo chamado volta várias vezes e cada atendente resolve de um jeito.',
    solution: '32 guias que vão do sintoma aos testes, explicam o porquê de cada passo e dizem quando escalar para o N2.',
    result: 'Base aberta no GitHub. Os guias são cenários didáticos, ainda não validados em laboratório.',
    stack: ['Windows', 'Redes', 'DHCP', 'Markdown'],
    links: [{ label: 'Ver no GitHub', href: 'https://github.com/MateusSantos590/base-troubleshooting', primary: true }]
  },
  {
    id: 'sentimento',
    num: '03',
    cat: 'IA aplicada · Web app',
    title: 'Detector de sentimento',
    problem: 'Ler avaliações de clientes uma por uma não escala.',
    solution: 'App web que recebe uma avaliação em português e diz se ela é positiva, neutra ou negativa, com a confiança do modelo (Hugging Face).',
    result: 'Publicado no Streamlit. A acurácia foi medida em apenas 20 frases escritas à mão, então serve como estudo.',
    stack: ['Python', 'Hugging Face', 'Streamlit'],
    image: {
      avif: '/img/projeto-sentimento-640.avif 640w, /img/projeto-sentimento-960.avif 960w, /img/projeto-sentimento-1200.avif 1200w',
      webp: '/img/projeto-sentimento-640.webp 640w, /img/projeto-sentimento-960.webp 960w, /img/projeto-sentimento-1200.webp 1200w',
      jpg: '/img/projeto-sentimento.jpg',
      w: 1200,
      h: 984,
      alt: 'Tela do app: a avaliação “O produto chegou rápido e funcionou perfeitamente, adorei!” classificada como positiva, com 91% de confiança.'
    },
    links: [
      { label: 'Abrir o app', href: 'https://mateussantos590-detector-de-sentimentos-app-tkpz9d.streamlit.app/', primary: true },
      { label: 'Código', href: 'https://github.com/MateusSantos590/detector_de_sentimentos' }
    ]
  },
  {
    id: 'enem',
    num: '04',
    cat: 'Análise de Dados',
    title: 'Desigualdade educacional no ENEM 2023',
    problem: 'Como a renda familiar se relaciona com o desempenho no ENEM? A pergunta serviria para orientar a distribuição de bolsas de uma edtech.',
    solution: 'Análise exploratória dos microdados de 2023 em Python e Pandas, relacionando renda familiar e notas.',
    result: 'Código e análise abertos no GitHub.',
    stack: ['Python', 'Pandas', 'Microdados INEP'],
    links: [{ label: 'Ver no GitHub', href: 'https://github.com/MateusSantos590/Projeto_analise_dados-desigualdade_educacional_no_brasil_ENEM23', primary: true }]
  },
  {
    id: 'web',
    num: '05',
    cat: 'Desenvolvimento Web',
    title: 'Landing pages para pequenos negócios',
    problem: 'Negócio de bairro sem site perde cliente que procura no celular.',
    solution: 'Páginas de apresentação responsivas, feitas para o celular e publicadas na Vercel.',
    result: 'Três páginas no ar: uma barbearia, uma adega e uma ótica.',
    stack: ['Front-end', 'Responsivo', 'Vercel'],
    links: [
      { label: 'Barbearia', href: 'https://arapuka-barber.vercel.app', primary: true },
      { label: 'Adega', href: 'https://landing-page-adegadoale.vercel.app' },
      { label: 'Ótica', href: 'https://optica-style.vercel.app' }
    ]
  }
];

export const OTHER_PROJECTS = [
  { name: 'Flappy Bird Custom', desc: 'Jogo com temas, moedas e personalização.', stack: 'Python, Pygame', href: 'https://github.com/MateusSantos590/Game_Flappy-Bird-Custom' },
  { name: 'Controle de senhas', desc: 'Gerenciador de credenciais para uso diário.', stack: 'Python', href: 'https://github.com/MateusSantos590/Controle-de-senhas' }
];

export const ABOUT = [
  'Sou apaixonado por tecnologia, e o que me trouxe para a área foi a vontade de aprender coisas novas todos os dias.',
  'Meus primos foram os primeiros a me incentivar a transformar esse interesse em carreira. Hoje curso ADS na UNG e atendo pequenos negócios como freelancer, onde pratico o que mais gosto: ouvir, organizar e resolver.'
];

export const TIMELINE = [
  { when: 'Ago 2025 – hoje', t: 'Freelancer na NexaData Insights', p: 'Atendo cinco pequenos negócios: identifico necessidades, explico soluções em linguagem acessível e acompanho as demandas nos prazos combinados.' },
  { when: 'Mar – jul 2026', t: 'Suporte de TI na IZATEC', p: 'Suporte a alunos em uma plataforma de aulas de programação e criação de conteúdos sobre Java e Python.' },
  { when: '2025 – 2027', t: 'Análise e Desenvolvimento de Sistemas, UNG', p: 'Tecnólogo EAD, cursando, com conclusão prevista para 2027.' }
];

export const SKILLS = [
  { domain: 'Dados & BI', items: ['Python', 'Pandas', 'SQL', 'Excel', 'Power BI'] },
  { domain: 'Desenvolvimento & Automação', items: ['Python', 'n8n', 'Lógica de programação', 'Git', 'GitHub'] },
  {
    domain: 'Infraestrutura & Suporte',
    items: ['Windows 10/11', 'Instalação de sistemas', 'Montagem de computadores', 'Diagnóstico de hardware', 'Drivers e impressoras', 'TCP/IP', 'DNS', 'DHCP', 'VPN', 'PowerShell', 'Linux', 'Microsoft 365', 'Google Workspace']
  }
];

const FIAP_VERIFY = 'https://on.fiap.com.br/validar-certificado/';

export const CERTS = [
  { org: 'FIAP', title: 'Big Data & Analytics', date: '2026-06-02', hours: 60, href: FIAP_VERIFY, key: '80A55FA5DDD70FFC8AD91CBB99855DB6' },
  { org: 'FIAP', title: 'Chatbots', date: '2026-03-24', hours: 60, href: FIAP_VERIFY, key: 'DD3157D368716A74DC4D6C33AEE3EF2A' },
  { org: 'Alura', title: 'Python: Inteligência Artificial Aplicada', date: '2026-02-08', hours: 12, href: 'https://cursos.alura.com.br/certificate/661c6918-eaaa-4d60-98b6-b59802ab5745' },
  { org: 'Alura', title: 'Git e GitHub: compartilhando e colaborando em projetos', date: '2026-02-08', hours: 8, href: 'https://cursos.alura.com.br/certificate/d77ce05d-a9cf-4ef1-b93f-2cf09f645cd1' },
  { org: 'Alura', title: 'Git e GitHub: dominando controle de versão de código', date: '2026-02-08', hours: 8, href: 'https://cursos.alura.com.br/certificate/8ee76ff7-894a-4334-9e6b-2cb49d8ec914' },
  { org: 'Alura', title: 'Python: crie a sua primeira aplicação', date: '2026-02-07', hours: 8, href: 'https://cursos.alura.com.br/certificate/301eeae9-1c25-4820-8ed2-698893ca8d50' },
  { org: 'Alura', title: 'Praticando Python: condicionais if, elif e else', date: '2026-02-10', hours: 2, href: 'https://cursos.alura.com.br/certificate/f481ab0b-d1ef-4ce9-aebf-4af77cf9a9c1' }
];

export const NAV = [
  { id: 'inicio', label: 'Início' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'stack', label: 'Stack' },
  { id: 'contato', label: 'Contato' }
];
