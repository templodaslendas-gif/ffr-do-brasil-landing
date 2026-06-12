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
    question: 'Vocês criam apenas sites?',
    answer: 'Não. Sites são apenas uma das nossas entregas. Também desenvolvemos sistemas sob medida, automações com n8n e WhatsApp, dashboards, integrações com IA e aplicações web completas para qualquer segmento.',
  },
  {
    question: 'Vocês fazem sistemas e apps?',
    answer: 'Sim. Desenvolvemos sistemas web sob medida: gestão de clientes, controle de processos, portais corporativos, plataformas SaaS e apps para negócios de todos os segmentos.',
  },
  {
    question: 'Vocês fazem automações?',
    answer: 'Sim. Criamos fluxos automáticos com n8n, WhatsApp Business API e integrações entre sistemas. Automatizamos atendimento, cobranças, relatórios e processos que hoje consomem tempo da sua equipe.',
  },
  {
    question: 'Posso contratar apenas uma landing page?',
    answer: 'Sim. Cada serviço tem orçamento e escopo próprio. Você pode contratar uma landing page isolada ou qualquer outro serviço sem obrigatoriedade de pacote.',
  },
  {
    question: 'Vocês atendem empresas pequenas?',
    answer: 'Sim. Atendemos desde empreendedores individuais até empresas de médio porte. O que importa não é o tamanho atual, mas a intenção de crescer com tecnologia e profissionalismo.',
  },
  {
    question: 'Posso evoluir o projeto depois?',
    answer: 'Sim, e isso é um dos nossos diferenciais. Entregamos projetos construídos para escalar. Você pode adicionar funcionalidades e evoluir conforme o negócio cresce, sem refazer do zero.',
  },
] as const
