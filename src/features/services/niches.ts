import type { LucideIcon } from 'lucide-react';
import {
  CalendarCheck, CreditCard, FileCheck2, Gauge, HeartPulse, Landmark, MessageCircle, Plane, Scale,
  Ruler, Search, ShieldCheck, ShoppingBag, Sparkles, Star, Target, Truck,
} from 'lucide-react';

/**
 * Páginas por segmento (/site-para-..., /loja-virtual, /landing-page). São páginas de busca para o público
 * brasileiro, por isso o texto fica aqui, só em português, e não em i18n/messages. Cada uma cita projetos
 * reais (pelo `image` do catálogo) para mostrar prova, não promessa.
 */
export type Niche = {
  slug: string;
  /** Nome curto (menu, links "também faço sites para"). */
  short: string;
  kicker: string;
  title: [string, string];
  lead: string;
  wa: string;
  why: { title: [string, string]; items: [LucideIcon, string, string][] };
  must: { title: [string, string]; items: string[] };
  cases: { title: [string, string]; sub: string; images: string[] };
  faq: [string, string][];
  /** false quando os planos de site não se aplicam (loja virtual tem orçamento próprio): some a seção e os preços do JSON-LD. */
  plans?: boolean;
};

export const niches: Niche[] = [
  {
    slug: '/site-para-medicos-e-psicologos',
    short: 'Médicos, psicólogos e clínicas',
    kicker: 'Sites para saúde · consultórios e clínicas',
    title: ['Site para médicos,', 'psicólogos e clínicas'],
    lead: 'Um site profissional para o seu consultório passa confiança antes da primeira consulta. Eu crio sites para médicos, psicólogos, psiquiatras e clínicas com design acolhedor, informações claras sobre atendimento e um caminho direto para agendar pelo WhatsApp.',
    wa: 'Oi Geovanna! Vi sua página de sites para saúde e quero um site para o meu consultório. Podemos conversar?',
    why: {
      title: ['Por que o seu', 'consultório precisa de um site'],
      items: [
        [Search, 'Pacientes pesquisam antes', 'Quem procura um especialista digita no Google "psicólogo perto de mim" ou o nome do médico. Um site bem feito aparece nessa busca.'],
        [HeartPulse, 'Confiança desde o primeiro contato', 'Formação, CRM ou CRP, abordagem e local de atendimento em um só lugar, com a sua cara.'],
        [CalendarCheck, 'Agendamento sem atrito', 'Botão de WhatsApp em todas as telas e, se quiser, integração com a sua agenda.'],
        [ShieldCheck, 'Dentro das regras do conselho', 'Textos e fotos pensados para respeitar as normas de publicidade do CFM e do CFP, sem promessas de resultado.'],
      ],
    },
    must: {
      title: ['O que não pode', 'faltar no site'],
      items: ['Especialidades e abordagens explicadas sem jargão', 'Formação e registro profissional (CRM, CRP)', 'Atendimento presencial e online, convênios e valores se quiser', 'Endereço com mapa e como chegar', 'Botão de WhatsApp e agendamento', 'Página sobre você, com foto profissional', 'Blog ou artigos para aparecer em mais buscas', 'Política de privacidade (LGPD)'],
    },
    cases: {
      title: ['Sites de saúde', 'que eu fiz'],
      sub: 'Projetos reais, no ar, de profissionais e clínicas que confiaram o atendimento a mim.',
      images: ['/projetos/draraiane.webp', '/projetos/dramarcella.webp', '/projetos/ignis.webp'],
    },
    faq: [
      ['Quanto custa um site para médico ou psicólogo?', 'Uma one page para consultório começa em R$ 590 e um site completo, com várias páginas e blog, começa em R$ 1.990. Na promoção de fim de ano esses valores caem para R$ 490 e R$ 1.590.'],
      ['O site respeita as regras do CFM e do CFP?', 'Sim. Não uso fotos de antes e depois, promessas de cura ou de resultado, e incluo os dados de registro profissional. Mesmo assim, a palavra final sobre o conteúdo é sempre sua e do seu conselho.'],
      ['Dá para agendar consultas pelo site?', 'Dá. O mais comum é o botão de WhatsApp com mensagem pronta, mas também integro com agendas online se você já usar uma.'],
      ['Meu site vai aparecer no Google?', 'O site sai com SEO técnico e otimizado para buscas como "psicólogo em [sua cidade]" ou a sua especialidade. Também te ajudo a ligar o site ao seu Perfil da Empresa no Google, que é o que mais pesa em buscas locais.'],
    ],
  },
  {
    slug: '/site-para-advogados',
    short: 'Advogados e escritórios',
    kicker: 'Sites para advocacia · escritórios e autônomos',
    title: ['Site para advogados', 'e escritórios'],
    lead: 'O site é o cartão de visitas do escritório na internet. Eu desenvolvo sites para advogados e escritórios de advocacia com visual sóbrio e moderno, áreas de atuação bem explicadas e contato rápido, tudo pensado para respeitar as regras de publicidade da OAB.',
    wa: 'Oi Geovanna! Vi sua página de sites para advocacia e quero um site para o meu escritório. Podemos conversar?',
    why: {
      title: ['Por que o escritório', 'precisa de um site'],
      items: [
        [Scale, 'Autoridade antes da reunião', 'O cliente pesquisa o advogado antes de ligar. Um site bem feito mostra experiência, áreas de atuação e equipe.'],
        [Search, 'Ser encontrado na hora certa', 'Quem tem um problema jurídico busca "advogado trabalhista", "advogado de família" e afins. Seu site pode estar nessa resposta.'],
        [FileCheck2, 'Publicidade dentro das regras', 'Conteúdo informativo, sem captação indevida, seguindo o Provimento 205/2021 da OAB.'],
        [MessageCircle, 'Contato direto', 'WhatsApp, formulário e agendamento de reunião, sem o cliente se perder no caminho.'],
      ],
    },
    must: {
      title: ['O que não pode', 'faltar no site'],
      items: ['Áreas de atuação, uma por página ou seção', 'Apresentação dos advogados com número da OAB', 'Endereço do escritório e atendimento online', 'Artigos que respondem dúvidas comuns dos clientes', 'Contato por WhatsApp e formulário', 'Visual sóbrio, com a identidade do escritório', 'Política de privacidade (LGPD)', 'Carregamento rápido e versão para celular'],
    },
    cases: {
      title: ['Sites de advocacia', 'que eu fiz'],
      sub: 'Escritórios reais que estão no ar com sites feitos por mim.',
      images: ['/projetos/mflaw.webp', '/projetos/hmae.webp'],
    },
    faq: [
      ['Quanto custa um site para advogado?', 'Uma landing page para advogado autônomo começa em R$ 890 e um site institucional para escritório começa em R$ 1.990. Na promoção de fim de ano: R$ 690 e R$ 1.590.'],
      ['O site segue as regras da OAB?', 'Sim. O conteúdo é informativo, sem promessa de resultado, sem menção a valores de causas e sem captação de clientela, como pede o Provimento 205/2021. A revisão final é sua.'],
      ['Posso ter um blog jurídico?', 'Pode e vale a pena: artigos respondendo dúvidas comuns são uma das melhores formas de aparecer no Google para quem procura um advogado.'],
      ['Vocês fazem a parte de domínio e e-mail?', 'Eu te ajudo a registrar o domínio (seuescritorio.adv.br ou .com.br), publico o site e oriento a configuração do e-mail profissional.'],
    ],
  },
  {
    slug: '/site-para-agencia-de-viagens',
    short: 'Agências de viagens',
    kicker: 'Sites para turismo · agências e roteiros',
    title: ['Site para agência', 'de viagens'],
    lead: 'Viagem se vende com imagem e com confiança. Eu crio sites e landing pages para agências de viagens que mostram cada roteiro como ele merece: fotos grandes, itinerário dia a dia, o que está incluso e um botão para o cliente chamar no WhatsApp na hora em que decide.',
    wa: 'Oi Geovanna! Vi sua página de sites para agências de viagens e quero um site para a minha agência. Podemos conversar?',
    why: {
      title: ['Por que a agência', 'precisa de um site'],
      items: [
        [Plane, 'Uma página para cada destino', 'Cada roteiro com a própria landing page, pronta para anúncios e para buscas como "pacote Itália".'],
        [Sparkles, 'Desejo à primeira vista', 'Design que valoriza as fotos do destino e conta a viagem como uma história.'],
        [MessageCircle, 'Venda no WhatsApp', 'O cliente vê o roteiro e fala com você no momento da decisão, com a mensagem já pronta.'],
        [Gauge, 'Rápido até no 4G', 'Imagens otimizadas para o site abrir rápido no celular, onde a maioria dos clientes está.'],
      ],
    },
    must: {
      title: ['O que não pode', 'faltar no site'],
      items: ['Roteiro dia a dia de cada destino', 'O que está e o que não está incluso', 'Datas de saída e formas de pagamento', 'Depoimentos e fotos de viajantes', 'Botão de WhatsApp com o destino na mensagem', 'Galeria de fotos leve e bonita', 'Página da agência com CNPJ e Cadastur', 'Versão para celular impecável'],
    },
    cases: {
      title: ['Sites de turismo', 'que eu fiz'],
      sub: 'A Mundo Pro Viagens tem um site principal e uma landing page para cada roteiro, todos feitos por mim.',
      images: ['/projetos/mundoproonepage.webp', '/projetos/mundoproitalia.webp', '/projetos/mundoprotailandia.webp', '/projetos/mundoproperu.webp'],
    },
    faq: [
      ['Quanto custa um site para agência de viagens?', 'Uma landing page por destino começa em R$ 890 e um site completo para a agência começa em R$ 1.990. Na promoção de fim de ano: R$ 690 e R$ 1.590. Para vários destinos, faço um valor fechado.'],
      ['Consigo usar as páginas em anúncios?', 'Sim. As landing pages são feitas para isso: carregam rápido, têm uma chamada clara e podem receber o pixel do Meta e o Google Ads.'],
      ['Dá para vender o pacote direto no site?', 'Dá. O mais comum no turismo é fechar pelo WhatsApp, mas posso integrar pagamento online quando fizer sentido.'],
      ['Posso atualizar datas e preços sozinha?', 'Posso deixar um painel simples para você editar, ou cuidar das atualizações para você no plano de manutenção.'],
    ],
  },
  {
    slug: '/site-para-arquitetos-e-designers-de-interiores',
    short: 'Arquitetos e designers',
    kicker: 'Sites para arquitetura e interiores · portfólio online',
    title: ['Site para arquitetos', 'e designers de interiores'],
    lead: 'Para quem trabalha com ambientes, o site é o portfólio que nunca sai de casa. Eu crio sites para arquitetos, designers de interiores e paisagistas que mostram os projetos em imagens grandes, explicam cada serviço com clareza e transformam a visita em pedido de orçamento pelo WhatsApp.',
    wa: 'Oi Geovanna! Vi sua página de sites para arquitetos e designers e quero um site para o meu escritório. Podemos conversar?',
    why: {
      title: ['Por que o seu', 'portfólio precisa de um site'],
      items: [
        [Sparkles, 'Seus projetos em destaque', 'Galerias que valorizam renders e fotos de obra, sem a compressão e o corte das redes sociais.'],
        [Search, 'Ser encontrado na sua cidade', 'Quem vai reformar busca "designer de interiores em [cidade]". O site responde essa busca.'],
        [MessageCircle, 'Orçamento sem ida e volta', 'Formulário que já pergunta tipo de ambiente, metragem e prazo e envia tudo pronto para o seu WhatsApp.'],
        [Gauge, 'Leve, mesmo com muitas fotos', 'Imagens otimizadas para a galeria abrir rápido no celular.'],
      ],
    },
    must: {
      title: ['O que não pode', 'faltar no site'],
      items: ['Portfólio por tipo de projeto (residencial, comercial, planejados)', 'Antes e depois e fotos da obra pronta', 'Serviços explicados: projeto, consultoria, acompanhamento de obra', 'Como funciona o seu processo, etapa por etapa', 'Formulário de orçamento que vai para o WhatsApp', 'Depoimentos de clientes', 'Registro profissional (CAU ou ABD) e região atendida', 'Versão para celular impecável'],
    },
    cases: {
      title: ['Site de interiores', 'que eu fiz'],
      sub: 'O site da Giselle Anjos tem serviços, galeria de projetos em 3D e um formulário de orçamento que monta a mensagem para o WhatsApp.',
      images: ['/projetos/designergiselle.webp'],
    },
    faq: [
      ['Quanto custa um site para arquiteto ou designer?', 'Uma one page com portfólio começa em R$ 590 e um site completo, com páginas por tipo de projeto, começa em R$ 1.990. Na promoção de fim de ano: R$ 490 e R$ 1.590.'],
      ['Consigo adicionar projetos novos depois?', 'Sim. Posso deixar um jeito simples de você subir novos projetos, ou cuidar das atualizações para você.'],
      ['As fotos não vão deixar o site lento?', 'Não. Todas as imagens são convertidas para formatos modernos e carregadas só quando aparecem na tela.'],
      ['Atende arquitetos de qualquer cidade?', 'Sim, o atendimento é todo online, com reuniões por vídeo e conversa pelo WhatsApp, para todo o Brasil.'],
    ],
  },
  {
    slug: '/loja-virtual',
    plans: false,
    short: 'Lojas virtuais',
    kicker: 'E-commerce sob medida · PIX, cartão e frete',
    title: ['Criação de', 'loja virtual'],
    lead: 'Uma loja virtual própria, com a identidade da sua marca e sem depender de marketplace. Eu desenvolvo e-commerce sob medida com pagamento por PIX e cartão, cálculo de frete, cupons e um painel para você cuidar dos produtos, do estoque e dos pedidos sozinha.',
    wa: 'Oi Geovanna! Vi sua página de loja virtual e quero criar a loja da minha marca. Podemos conversar?',
    why: {
      title: ['Por que ter a sua', 'própria loja'],
      items: [
        [ShoppingBag, 'Sua marca em primeiro lugar', 'Nada de vitrine genérica: a loja conta a história da marca e destaca o que ela tem de único.'],
        [CreditCard, 'PIX e cartão integrados', 'Checkout com Mercado Pago, aprovação na hora e menos carrinhos abandonados.'],
        [Truck, 'Frete calculado de verdade', 'Integração com Correios e transportadoras via Melhor Envio, com retirada no local se quiser.'],
        [Target, 'Você no controle', 'Painel para cadastrar produtos, cores, tamanhos, estoque, cupons e acompanhar pedidos.'],
      ],
    },
    must: {
      title: ['O que vem', 'na sua loja'],
      items: ['Catálogo com filtros por categoria, cor e tamanho', 'Página de produto com galeria e guia de medidas', 'Carrinho, cupons e checkout com PIX e cartão', 'Cálculo de frete e retirada', 'Painel administrativo de produtos e pedidos', 'E-mails de confirmação de pedido', 'SEO para cada produto aparecer no Google', 'Versão para celular, onde acontece a maioria das compras'],
    },
    cases: {
      title: ['Loja virtual', 'que eu fiz'],
      sub: 'A ASIO Sport Wear está no ar e vendendo, e a dona da marca cuida de tudo sozinha pelo painel.',
      images: ['/projetos/use-asio.webp'],
    },
    faq: [
      ['Quanto custa criar uma loja virtual?', 'Depende da quantidade de produtos, das integrações e do painel. Faço um orçamento fechado depois de entender o seu catálogo, e a conversa é grátis.'],
      ['Preciso pagar mensalidade de plataforma?', 'Não para a loja em si: ela é sua. Você paga só a hospedagem e as taxas do meio de pagamento (como as do Mercado Pago).'],
      ['Consigo cadastrar os produtos sozinha?', 'Sim. O painel foi pensado para quem não é da área: produtos, variações, estoque, cupons e pedidos em telas simples.'],
      ['A loja aparece no Google?', 'Cada produto tem título, descrição e dados estruturados para aparecer nas buscas, e a loja é rápida, o que também conta para o Google.'],
    ],
  },
  {
    slug: '/landing-page',
    short: 'Landing pages',
    kicker: 'Páginas de venda · captação e anúncios',
    title: ['Criação de', 'landing page'],
    lead: 'Uma landing page é uma página com um único objetivo: vender, captar contatos ou agendar. Eu crio landing pages rápidas, com design exclusivo e texto organizado para conversão, prontas para receber tráfego de anúncios no Google e no Instagram.',
    wa: 'Oi Geovanna! Vi sua página de landing pages e quero criar uma para o meu negócio. Podemos conversar?',
    why: {
      title: ['Por que uma', 'landing page converte'],
      items: [
        [Target, 'Um objetivo, um caminho', 'Sem menus que distraem: a pessoa lê, entende a oferta e clica no botão.'],
        [Gauge, 'Carrega em segundos', 'Página leve, nota alta no PageSpeed e menos dinheiro de anúncio desperdiçado.'],
        [Star, 'Prova que convence', 'Depoimentos, números e garantias no lugar certo da página.'],
        [MessageCircle, 'Contato no clique', 'WhatsApp com mensagem pronta ou formulário que cai direto para você.'],
      ],
    },
    must: {
      title: ['O que vem', 'na sua landing page'],
      items: ['Design exclusivo com a sua identidade', 'Texto organizado em seções que levam à ação', 'Botões de WhatsApp e formulários', 'Pixel do Meta e Google Ads e Analytics', 'Versão para celular impecável', 'SEO básico para também aparecer nas buscas', 'Domínio e publicação com HTTPS', 'Ajustes depois do lançamento'],
    },
    cases: {
      title: ['Landing pages', 'que eu fiz'],
      sub: 'Algumas das landing pages que estão no ar e trabalhando para os meus clientes.',
      images: ['/projetos/plannervencedor.webp', '/projetos/hmae.webp', '/projetos/mundoproeurotrip.webp'],
    },
    faq: [
      ['Quanto custa uma landing page?', 'A Landing Profissional (até 7 seções) custa R$ 890 e a Landing Premium (até 10 seções) R$ 1.490. Na promoção de fim de ano: R$ 690 e R$ 1.190.'],
      ['Qual a diferença entre landing page e site?', 'O site apresenta o negócio inteiro, com várias páginas. A landing page foca em uma oferta e em uma ação, por isso costuma converter mais em campanhas.'],
      ['Você escreve os textos?', 'Organizo a estrutura e ajusto os textos para conversão a partir das informações que você me passa sobre o produto e o público.'],
      ['Funciona com anúncios do Instagram e do Google?', 'Sim. Instalo o pixel do Meta, a tag do Google Ads e o Analytics para você medir cada clique.'],
    ],
  },
];

/** Conteúdo da página por segmento. As rotas vêm do seo.json (`label`), então cada uma precisa ter conteúdo aqui. */
export function nicheBySlug(slug: string): Niche {
  const niche = niches.find(n => n.slug === slug);
  if (!niche) throw new Error(`Sem conteúdo para a página por segmento ${slug} (ver features/services/niches.ts)`);
  return niche;
}

/** Ícone de cada segmento nos links "também faço sites para". */
export const nicheIcons: Record<string, LucideIcon> = {
  '/site-para-medicos-e-psicologos': HeartPulse,
  '/site-para-advogados': Landmark,
  '/site-para-agencia-de-viagens': Plane,
  '/loja-virtual': ShoppingBag,
  '/landing-page': Target,
  '/site-para-arquitetos-e-designers-de-interiores': Ruler,
};
