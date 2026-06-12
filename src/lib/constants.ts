export const COMPANY = {
  name: 'FFR do Brasil Technology',
  slogan: 'Ajudamos empresas a crescerem e faturarem mais no digital.',
  whatsapp: {
    number: '5545999317831',
    message: 'Olá, quero criar um projeto digital com a FFR do Brasil Technology.',
  },
} as const

export const WHATSAPP_URL = `https://wa.me/${COMPANY.whatsapp.number}?text=${encodeURIComponent(COMPANY.whatsapp.message)}`

export const NAV_LINKS = [
  { label: 'Soluções',    href: '#solucoes' },
  { label: 'Portfólio',   href: '#portfolio' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Sobre',       href: '#sobre' },
  { label: 'Contato',     href: '#contato' },
] as const

export const SOLUTIONS = [
  {
    id: 'sites',
    title: 'Sites Premium',
    description: 'Presença digital que transmite autoridade, aparece no Google e converte visitantes em clientes reais.',
    icon: 'Globe',
  },
  {
    id: 'landing-pages',
    title: 'Landing Pages',
    description: 'Páginas de alta conversão com copy estratégica, design de impacto e foco em um único objetivo: vender.',
    icon: 'Target',
  },
  {
    id: 'sistemas',
    title: 'Sistemas Sob Medida',
    description: 'Aplicações web e apps criados para o seu processo — não o contrário. Escale sem precisar contratar mais.',
    icon: 'Layers',
  },
  {
    id: 'automacoes',
    title: 'Automações Inteligentes',
    description: 'WhatsApp, n8n, APIs e fluxos automáticos que eliminam tarefas repetitivas e aumentam sua capacidade.',
    icon: 'Zap',
  },
  {
    id: 'dashboards',
    title: 'Dashboards e Indicadores',
    description: 'Visualize faturamento, leads, produção e métricas em tempo real. Decida com dados, não com intuição.',
    icon: 'BarChart3',
  },
  {
    id: 'integracoes',
    title: 'Integrações e IA',
    description: 'Conecte ferramentas, automatize respostas e use inteligência artificial no seu processo de vendas e atendimento.',
    icon: 'Bot',
  },
] as const

export const PORTFOLIO_ITEMS = [
  {
    id: 'granjaflow',
    title: 'GranjaFlow',
    description: 'Sistema de gestão para granjas com controle de lotes, mortalidade e relatórios automáticos.',
    tags: ['Sistema', 'Agro', 'Dashboard'],
    badge: true,
  },
  {
    id: 'churchops',
    title: 'ChurchOps',
    description: 'Plataforma de gestão ministerial com membros, células, eventos e financeiro integrado.',
    tags: ['Sistema', 'SaaS', 'App'],
    badge: true,
  },
  {
    id: 'orcamento',
    title: 'Sistema de Orçamentos',
    description: 'Geração automática de propostas profissionais com aprovação digital e notificações.',
    tags: ['Automação', 'Negócios'],
    badge: true,
  },
  {
    id: 'empresarial',
    title: 'Sites Empresariais',
    description: 'Sites premium para empresas locais e nacionais com foco em conversão e autoridade.',
    tags: ['Site', 'Premium'],
    badge: false,
  },
  {
    id: 'landing',
    title: 'Landing Pages',
    description: 'Páginas de captura e vendas para negócios locais com copy estratégica e design de impacto.',
    tags: ['Landing', 'Conversão'],
    badge: false,
  },
] as const

export const HOW_IT_WORKS = [
  { step: 1, title: 'Diagnóstico',         description: 'Entendemos seu negócio, objetivos e desafios com profundidade.' },
  { step: 2, title: 'Estratégia',          description: 'Definimos o caminho mais inteligente para alcançar seus resultados.' },
  { step: 3, title: 'Design e Protótipo',  description: 'Criamos a experiência visual antes de escrever uma linha de código.' },
  { step: 4, title: 'Desenvolvimento',     description: 'Construímos com tecnologia moderna, performática e escalável.' },
  { step: 5, title: 'Testes',              description: 'Validamos tudo: performance, responsividade, segurança e usabilidade.' },
  { step: 6, title: 'Publicação',          description: 'Lançamos o projeto com deploy profissional e configuração completa.' },
  { step: 7, title: 'Evolução Contínua',   description: 'Acompanhamos os resultados e evoluímos conforme seu negócio cresce.' },
] as const

export const FAQ_ITEMS = [
  {
    question: 'Quanto tempo leva para criar um site ou sistema?',
    answer: 'Depende da complexidade. Um site institucional premium leva de 7 a 15 dias úteis. Sistemas e apps sob medida têm prazo definido após o diagnóstico, geralmente entre 30 e 90 dias.',
  },
  {
    question: 'Vocês atendem empresas de qualquer segmento?',
    answer: 'Sim. Atendemos empresas de todos os segmentos — do comércio local à indústria. O que importa é que você quer crescer no digital com seriedade.',
  },
  {
    question: 'Preciso ter CNPJ para contratar?',
    answer: 'Não. Atendemos tanto pessoas jurídicas quanto profissionais autônomos e empreendedores individuais.',
  },
  {
    question: 'Vocês fazem manutenção após a entrega?',
    answer: 'Sim. Oferecemos evolução contínua após a publicação. Podemos acompanhar seu projeto com planos mensais de suporte, atualizações e melhorias.',
  },
  {
    question: 'Posso ver projetos reais de vocês?',
    answer: 'Os projetos demonstrativos exibidos no portfólio representam nossa capacidade técnica. Entre em contato para conversar sobre cases específicos.',
  },
] as const
