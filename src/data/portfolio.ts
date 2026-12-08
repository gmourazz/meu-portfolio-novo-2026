import type { LucideIcon } from 'lucide-react';
import {
  MessagesSquare, PenTool, CodeXml, Rocket, Headset, GraduationCap, RadioTower, Laptop, Smartphone,
} from 'lucide-react';
import { projects } from './projects';
import { certificates } from './certificates';
import { testimonials } from './about';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
export const devicon = (name: string, variant = 'original') => `${DEVICON}${name}/${name}-${variant}.svg`;

// Seções que contam como "conquista" ao entrar na viewport — título + XP do toast
export const achievements: Record<string, [string, string]> = {
  sobre: ['Conheceu a dev', '+150 XP'],
  historia: ['Desbloqueou o modo história', '+200 XP'],
  processo: ['Descobriu como eu trabalho', '+150 XP'],
  mobile: ['Modo mobile ativado', '+200 XP'],
  projetos: ['Explorador de projetos', '+300 XP'],
  experiencia: ['Leu o lore', '+150 XP'],
  stack: ['Inventário aberto', '+100 XP'],
  feedbacks: ['Reputação 5.0', '+250 XP'],
  contato: ['Chefão final: contato', '+500 XP'],
};

export const navItems: [string, string][] = [
  ['inicio', 'Início'], ['sobre', 'Sobre'], ['historia', 'História'], ['mobile', 'Mobile'],
  ['projetos', 'Projetos'], ['experiencia', 'Experiência'], ['feedbacks', 'Feedbacks'],
];

export const marqueeWords = ['React Native', 'iOS', 'Android', 'React', 'TypeScript', 'Node.js'];

export const chipsLight = [
  ['react', 'React'], ['react', 'React Native'], ['typescript', 'TypeScript'], ['nodejs', 'Node.js'],
  ['postgresql', 'PostgreSQL'], ['tailwindcss', 'Tailwind'], ['supabase', 'Supabase'],
].map(([icon, n]) => ({ n, icon: devicon(icon) }));

export const chipsDark = [
  ['apple', 'iOS'], ['android', 'Android'], ['figma', 'Figma'], ['docker', 'Docker'], ['git', 'Git'], ['vitejs', 'Vite'],
].map(([icon, n]) => ({ n, icon: devicon(icon) }));

export const skills: [string, number][] = [['React', 95], ['React Native', 90], ['TypeScript', 90], ['UI / UX', 85], ['Node.js', 75]];

export const manifesto = {
  text: 'Enquanto outros entregam código, eu entrego resultado. Cada pixel com propósito, cada prazo cumprido — da primeira reunião à publicação nas lojas.',
  highlight: new Set(['resultado.', 'propósito,', 'publicação', 'lojas.']),
};

export const playerInfo = [
  { k: 'idade', v: '24 anos' }, { k: 'classe', v: 'Eng. de Software' },
  { k: 'plataformas', v: 'Web · iOS · Android' }, { k: 'skill especial', v: 'Identidade única' },
];

export const story = [
  { n: '01', stage: 'FASE 1 · INFÂNCIA', t: 'Player 2 do meu pai', d: 'Minha paixão por tecnologia começou cedo, graças ao meu pai. Era ao lado dele, no PlayStation, que eu descobria o mundo dos games — e ficava curiosa sobre como tudo aquilo funcionava.' },
  { n: '02', stage: 'FASE 2 · 19 ANOS', t: 'Meu primeiro computador', d: 'Aos 19 ganhei meu primeiro computador. A curiosidade virou prática: comecei a estudar, criar e entender o que existe por trás de cada tela.' },
  { n: '03', stage: 'FASE 3 · 2024', t: 'Engenharia de Software', d: 'Entrei na faculdade de Engenharia de Software e comecei minha jornada profissional, do suporte técnico ao desenvolvimento.' },
  { n: '04', stage: 'FASE ATUAL · LVL 24', t: 'Criando mundos digitais', d: 'Hoje desenvolvo apps web e mobile em produção e projetos sob medida — com a mesma curiosidade de quando segurava o controle pela primeira vez.' },
];

export const mobileFeats = [
  { t: 'iOS & Android', d: 'um código, duas lojas' }, { t: 'Publicação', d: 'App Store e Google Play' },
  { t: 'Testes E2E', d: 'automatizados' }, { t: 'CI/CD', d: 'entregas contínuas' },
];

// Prints dos apps mobile — deixe null para exibir o placeholder até ter as imagens em /public
export const phoneScreens: (string | null)[] = [null, null];

const homeProject = (image: string, short: { type?: string; niche: string; desc: string; tags: string[] }) => {
  const p = projects.find(pr => pr.image === image)!;
  return { title: p.title.split(' — ')[0], type: short.type ?? p.category, image: p.image, link: p.link, ...short };
};

export const homeProjects = [
  homeProject('/projetos/use-asio.webp', { niche: 'Moda Fitness', desc: 'E-commerce no ar e vendendo, com painel admin, frete real dos Correios via Melhor Envio e pagamento PIX e cartão com Mercado Pago.', tags: ['Next.js', 'Supabase', 'Mercado Pago'] }),
  homeProject('/projetos/designergiselle.webp', { niche: 'Design de Interiores', desc: 'Site com galeria de projetos 3D e formulário de orçamento que monta a mensagem direto no WhatsApp.', tags: ['React', 'TypeScript', 'UI/UX'] }),
  homeProject('/projetos/reevi.webp', { niche: 'Portal de Notícias', desc: 'Portal de cultura com painel admin feito do zero — saiu do WordPress e publica notícias, banners e anúncios sem código.', tags: ['React', 'Supabase', 'Painel Admin'] }),
  homeProject('/projetos/draraiane.webp', { niche: 'Cardiologia', desc: 'Substituiu um site de Canva por código próprio, com pixel de rastreamento e foco em captação via Google Ads.', tags: ['React', 'SEO', 'Ads'] }),
  homeProject('/projetos/dramarcella.webp', { niche: 'Psiquiatria', desc: 'Site sofisticado que transmite confiança e facilita o agendamento de consultas.', tags: ['React', 'SEO', 'Agendamento'] }),
  homeProject('/projetos/plannervencedor.webp', { niche: 'Esporte', desc: 'Landing do 1º planner para jogadores de futebol, com checkout integrado e mobile first.', tags: ['React', 'Checkout', 'Conversão'] }),
  homeProject('/projetos/mflaw.webp', { niche: 'Advocacia', desc: 'Site para Direito Empresarial em SP com painel admin para a cliente publicar conteúdo.', tags: ['React', 'Painel Admin'] }),
  homeProject('/projetos/hmae.webp', { niche: 'Advocacia', desc: 'Landing para campanha de Google Ads trabalhista, desenhada para converter em consultas.', tags: ['React', 'Conversão', 'SEO'] }),
  { ...homeProject('/projetos/mundoproitalia.webp', { type: 'Landing Pages', niche: 'Turismo', desc: 'Série de landings temáticas — Itália, Eurotrip e Tailândia — cada uma com identidade própria.', tags: ['React', 'UI/UX', 'WhatsApp'] }), title: 'Mundo Pro Viagens' },
];

export const quests: { n: string; t: string; d: string; items: string[]; icon: LucideIcon }[] = [
  { n: '01', t: 'Conversa inicial', d: 'Entendo seu negócio, seu público e seus objetivos. Você recebe um orçamento claro, sem compromisso.', items: ['Briefing', 'Orçamento grátis'], icon: MessagesSquare },
  { n: '02', t: 'Design', d: 'Crio a interface com identidade própria e valido cada tela com você antes de programar.', items: ['Protótipo no Figma', 'Sua aprovação'], icon: PenTool },
  { n: '03', t: 'Desenvolvimento', d: 'Construo com React, React Native e TypeScript, com testes e atualizações frequentes.', items: ['Código limpo', 'Testes automatizados'], icon: CodeXml },
  { n: '04', t: 'Entrega e suporte', d: 'Publico na web ou nas lojas e continuo acompanhando depois do lançamento.', items: ['Publicação', 'Suporte contínuo'], icon: Rocket },
];

export const pipeline: { label: string; period: string; role: string; company: string; desc: string; tags: string[]; icon: LucideIcon; current?: boolean }[] = [
  { label: 'Fase 1 · Primeiro emprego', period: 'jul 2024 — fev 2025', role: 'Analista de Suporte', company: 'Deroyque IT', desc: 'Suporte técnico, planejamento e atendimento a clientes — onde aprendi a ouvir o usuário.', tags: ['Atendimento', 'Planejamento'], icon: Headset },
  { label: 'Fase 2 · Formação', period: '2024 — 2028', role: 'Engenharia de Software', company: 'Anhanguera Educacional', desc: 'Bacharelado em andamento, somado à Formação JavaScript da Rocketseat e 55+ certificações.', tags: ['Bacharelado', 'Rocketseat'], icon: GraduationCap },
  { label: 'Fase 3 · Telecom', period: 'fev — set 2025', role: 'Analista de Suporte', company: 'Algar Telecom', desc: 'Diagnóstico e resolução de problemas técnicos com foco na experiência do cliente.', tags: ['Diagnóstico', 'Git'], icon: RadioTower },
  { label: 'Fase 4 · Freelance · atual', period: 'abr 2025 — hoje', role: 'Engenheira de Software', company: '99Freelas', desc: 'Sites, landing pages, lojas e apps sob medida para pequenos negócios — de ponta a ponta, com 57+ projetos nota 5.0.', tags: ['React', 'React Native', 'Tailwind'], icon: Laptop },
  { label: 'Fase 5 · Tempo integral · atual', period: 'set 2025 — hoje', role: 'Desenvolvedora de Software', company: 'Ctributária', desc: 'Apps Android e iOS em produção com React Native e TypeScript, interfaces web em React, testes E2E e APIs com Node.js e PostgreSQL.', tags: ['React Native', 'React', 'TypeScript', 'Node.js', 'E2E'], icon: Smartphone, current: true },
];

export const stackGroups: { title: string; items: { n: string; icon?: string; glyph?: string }[] }[] = [
  { title: 'mobile', items: [{ n: 'React Native', icon: devicon('react') }, { n: 'iOS', icon: devicon('apple') }, { n: 'Android', icon: devicon('android') }, { n: 'CI/CD', icon: devicon('githubactions') }] },
  { title: 'front-end', items: [{ n: 'React', icon: devicon('react') }, { n: 'TypeScript', icon: devicon('typescript') }, { n: 'Vite', icon: devicon('vitejs') }, { n: 'Tailwind', icon: devicon('tailwindcss') }, { n: 'Framer Motion', icon: devicon('framermotion') }] },
  { title: 'back-end', items: [{ n: 'Node.js', icon: devicon('nodejs') }, { n: 'PostgreSQL', icon: devicon('postgresql') }, { n: 'MySQL', icon: devicon('mysql') }, { n: 'Supabase', icon: devicon('supabase') }, { n: 'REST APIs', glyph: '{ }' }] },
  { title: 'qualidade & ferramentas', items: [{ n: 'Testes E2E', icon: devicon('cypressio') }, { n: 'Git', icon: devicon('git') }, { n: 'Docker', icon: devicon('docker') }, { n: 'Figma', icon: devicon('figma') }, { n: 'Postman', icon: devicon('postman') }] },
];

export const certTabs = ['Todos', 'Dados', 'IA & ML', 'Cloud'] as const;
export type CertTab = typeof certTabs[number];

function certCategory(title: string): CertTab | null {
  if (/aws|nuvem|cloud|az-900/i.test(title)) return 'Cloud';
  if (/machine learning|redes neurais|svm|genétic|bioinspirad|\bia\b|datasets/i.test(title)) return 'IA & ML';
  if (/dados|python|etl|excel|sql/i.test(title)) return 'Dados';
  return null;
}

function certIcon(title: string, cat: CertTab | null): string {
  if (cat === 'Cloud') return /az-900/i.test(title) ? devicon('azure') : /aws/i.test(title) ? devicon('amazonwebservices', 'original-wordmark') : devicon('googlecloud');
  if (cat === 'IA & ML') return devicon('tensorflow');
  if (cat === 'Dados') return devicon('python');
  return devicon('javascript');
}

const maxHours = Math.max(...certificates.map(c => parseFloat(c.hours)));

export const homeCertificates = certificates.map(c => {
  const hours = parseFloat(c.hours);
  const cat = certCategory(c.title);
  return {
    title: c.title, org: c.institution, hours: c.hours, link: c.link, cat,
    icon: certIcon(c.title, cat),
    xp: Math.round(hours * 10),
    bar: Math.max(8, Math.round(Math.sqrt(hours / maxHours) * 100)) + '%',
  };
});

export const reviews = testimonials.map(t => ({ n: t.name, q: t.text, p: t.project }));
