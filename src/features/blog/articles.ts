/**
 * Guias do blog. Só em português (buscas brasileiras), por isso o texto fica aqui e não em i18n/messages.
 * O título e a descrição do <head> ficam no seo.json (mesma rota); aqui fica o conteúdo da página.
 *
 * Corpo: cada item de `body` é um parágrafo (string) ou uma lista (string[]).
 * Links internos no texto: [texto](/rota). Negrito: **texto**.
 */
export type Article = {
  slug: string;
  category: string;
  h1: string;
  lead: string;
  readMin: number;
  /** AAAA-MM-DD */
  published: string;
  updated: string;
  sections: { h2: string; body: (string | string[])[] }[];
  /** Pergunta e resposta curtas no fim (viram FAQPage). */
  faq?: [string, string][];
};

export const articles: Article[] = [
  {
    slug: '/quanto-custa-um-site',
    category: 'Preços',
    h1: 'Quanto custa um site em 2026? Valores reais e o que muda o preço',
    lead: 'A resposta curta: de algumas centenas a alguns milhares de reais. A resposta útil é entender o que entra nesse valor, para você comparar orçamentos sem cair em site barato que não traz cliente nem pagar caro pelo que não precisa.',
    readMin: 9,
    published: '2026-12-07',
    updated: '2026-12-07',
    sections: [
      {
        h2: 'O que define o preço de um site',
        body: [
          'Todo orçamento sério parte das mesmas perguntas. Quanto mais respostas "sim", maior o trabalho e o valor:',
          [
            '**Tamanho:** uma página só (one page) ou várias páginas, como Sobre, Serviços, Blog e Contato.',
            '**Design:** template pronto adaptado ou layout criado do zero com a sua identidade.',
            '**Funções:** formulário, agendamento, área de membros, pagamento online, painel para editar conteúdo.',
            '**Textos e fotos:** você já tem o conteúdo ou ele precisa ser organizado e escrito.',
            '**SEO e velocidade:** o site sai preparado para aparecer no Google ou só "fica no ar".',
            '**Suporte:** quem resolve quando algo precisa mudar depois do lançamento.',
          ],
        ],
      },
      {
        h2: 'Faixas de preço por tipo de site',
        body: [
          'Para dar uma referência concreta, estes são os valores dos meus planos, com preço fechado e design exclusivo em todos:',
          [
            '**One page (até 5 seções):** R$ 590. Ideal para profissional liberal que quer uma presença bonita e um botão de WhatsApp.',
            '**Landing page profissional (até 7 seções):** R$ 890. Página de venda ou captação, pronta para anúncios.',
            '**Landing page premium (até 10 seções):** R$ 1.490. Para ofertas que precisam de mais prova, depoimentos e perguntas frequentes.',
            '**Site institucional (até 20 páginas):** a partir de R$ 1.990. Empresas, escritórios e clínicas com várias áreas de atuação e blog.',
          ],
          'Lojas virtuais e sistemas (com pagamento, frete e painel administrativo) têm orçamento próprio, porque dependem do catálogo e das integrações. Veja como funciona na página de [criação de loja virtual](/loja-virtual).',
        ],
      },
      {
        h2: 'Custos que vêm depois do site',
        body: [
          'Além do desenvolvimento, todo site tem dois custos fixos pequenos, que são seus e não do desenvolvedor:',
          [
            '**Domínio:** o endereço (seunegocio.com.br), renovado todo ano no Registro.br.',
            '**Hospedagem:** onde o site fica guardado. Para sites rápidos como os que eu faço, existem opções gratuitas ou de baixo custo.',
          ],
          'Desconfie de propostas em que o domínio fica no nome de outra pessoa ou em que o site só funciona enquanto você paga uma mensalidade para quem o criou. O site precisa ser seu.',
        ],
      },
      {
        h2: 'Site barato sai caro?',
        body: [
          'Nem sempre, mas um site sem SEO, lento no celular ou sem uma chamada clara para o contato não gera clientes, e aí qualquer valor foi caro. Antes de fechar, pergunte:',
          [
            'Vou poder ver o design antes de ele ser programado?',
            'O site vai abrir rápido no celular?',
            'Ele sai com título, descrição e sitemap para o Google?',
            'O domínio e o acesso ficam no meu nome?',
            'Quem faz ajustes depois e quanto custa?',
          ],
        ],
      },
      {
        h2: 'Construtor, freelancer ou agência: quem cobra o quê',
        body: [
          'Existem três caminhos para ter um site, e cada um tem um tipo de custo diferente:',
          [
            '**Construtor de sites (Wix, Canva e similares):** você mesmo monta. O valor de entrada é baixo, mas a mensalidade é para sempre, e o tempo que você gasta montando, aprendendo e ajustando também é custo. O resultado costuma ser mais pesado e parecido com o de todo mundo.',
            '**Desenvolvedor freelancer:** um profissional cuida de tudo, do design à publicação. O preço é fechado por projeto e o atendimento é direto com quem faz. É o caminho que eu ofereço.',
            '**Agência:** equipe maior, com gerente de projeto, designer e desenvolvedor separados. Faz sentido para projetos grandes, mas o valor costuma ser bem mais alto, porque inclui toda essa estrutura.',
          ],
          'Para a maioria dos profissionais liberais e pequenas empresas, um freelancer experiente entrega o mesmo resultado de uma agência por uma fração do preço, e um site muito melhor do que o feito no construtor.',
        ],
      },
      {
        h2: 'O que precisa estar escrito no orçamento',
        body: [
          'Orçamento bom não deixa nada no ar. Confira se ele diz:',
          [
            'Quantas páginas ou seções o site terá.',
            'Se o design é exclusivo ou baseado em template.',
            'Quantas rodadas de ajuste estão incluídas.',
            'Se inclui versão para celular, SEO básico e cadastro no Google Search Console.',
            'Quem registra o domínio e em nome de quem ele fica.',
            'Prazo de entrega e forma de pagamento.',
            'O que acontece depois do lançamento: suporte, manutenção e quanto custam alterações.',
          ],
        ],
      },
      {
        h2: 'Manutenção: quanto custa manter o site',
        body: [
          'Um site em código próprio, sem plugins, quase não precisa de manutenção técnica: não há atualização de tema nem de plugin quebrando o site. O que existe são ajustes de conteúdo (trocar uma foto, um preço, um texto), que podem ser feitos pontualmente ou em um plano mensal, se você preferir não se preocupar com isso.',
        ],
      },
      {
        h2: 'Como pagar menos sem perder qualidade',
        body: [
          [
            '**Comece pequeno:** uma one page bem feita hoje vale mais do que um site enorme que nunca sai do papel. Dá para crescer depois.',
            '**Tenha o conteúdo pronto:** textos, fotos e logo organizados encurtam o prazo e evitam retrabalho.',
            '**Corte o que não vai usar:** área de membros, blog ou várias línguas só se fizerem parte do seu plano de verdade.',
            '**Fique de olho nas promoções:** de tempos em tempos os planos ganham desconto. Vale perguntar no orçamento.',
          ],
        ],
      },
      {
        h2: 'Como pedir um orçamento certeiro',
        body: [
          'Mande para o desenvolvedor três coisas: o que o seu negócio faz, o que você quer que o visitante faça no site (chamar no WhatsApp, agendar, comprar) e dois ou três sites que você acha bonitos. Com isso dá para dizer o plano certo e o prazo sem enrolação.',
          'Se quiser, me chama: o orçamento é grátis e você já sai sabendo o valor fechado. Veja também os [planos e valores](/criacao-de-sites#planos).',
        ],
      },
    ],
    faq: [
      ['Qual o site mais barato que vale a pena?', 'Uma one page bem feita, com design próprio, versão para celular, SEO básico e botão de WhatsApp. Ela resolve a presença online da maioria dos profissionais liberais.'],
      ['Tem mensalidade?', 'O desenvolvimento é pago uma vez. Depois ficam só o domínio (anual) e a hospedagem, que podem ser de baixo custo. Manutenção é opcional.'],
      ['Quanto tempo leva?', 'Uma landing page costuma ficar pronta em 7 a 15 dias. Sites maiores levam de 3 a 5 semanas, dependendo do conteúdo.'],
      ['Fazer o site sozinho no Wix sai mais barato?', 'No começo, sim. Mas a mensalidade não acaba, o site costuma ficar mais lento e genérico, e o seu tempo montando também custa. Para quem quer clientes vindo do Google, um site profissional costuma se pagar mais rápido.'],
      ['Preciso de CNPJ para ter um site?', 'Não. Dá para registrar um domínio .com.br com CPF. Profissionais liberais costumam usar o próprio nome, como nomesobrenome.com.br.'],
      ['O preço do site inclui os textos?', 'Eu organizo a estrutura e ajusto os textos a partir das informações que você me passa sobre o seu trabalho e o seu público.'],
    ],
  },
  {
    slug: '/como-criar-um-site-profissional',
    category: 'Passo a passo',
    h1: 'Como criar um site profissional para o seu negócio: passo a passo',
    lead: 'Criar um site não começa no código, começa em saber para quem ele é e o que ele precisa fazer. Este é o passo a passo que eu sigo com cada cliente, do zero até o site aparecendo no Google.',
    readMin: 7,
    published: '2026-12-07',
    updated: '2026-12-07',
    sections: [
      {
        h2: '1. Defina o objetivo do site',
        body: [
          'Um site que tenta fazer tudo não faz nada bem. Escolha a ação principal: receber mensagens no WhatsApp, agendar consultas, vender produtos ou captar contatos. Todo o resto do site existe para levar a pessoa até essa ação.',
        ],
      },
      {
        h2: '2. Escolha o formato: landing page, site ou loja',
        body: [
          [
            '**Landing page:** uma página focada em uma oferta. Ótima para anúncios e lançamentos. Veja [criação de landing page](/landing-page).',
            '**Site institucional:** várias páginas que apresentam o negócio inteiro. O formato mais comum para clínicas, escritórios e empresas.',
            '**Loja virtual:** catálogo, carrinho, pagamento e frete. Veja [criação de loja virtual](/loja-virtual).',
          ],
          'Na dúvida, leia [landing page ou site institucional: qual escolher](/landing-page-ou-site-institucional).',
        ],
      },
      {
        h2: '3. Registre o domínio',
        body: [
          'O domínio é o endereço do site. Para empresas brasileiras, o .com.br é registrado no Registro.br e precisa de CPF ou CNPJ. Prefira um nome curto, fácil de falar e sem hífen. Registre no seu nome: o domínio é um patrimônio do seu negócio.',
        ],
      },
      {
        h2: '4. Organize o conteúdo',
        body: [
          'Antes do design, junte o que o site vai dizer:',
          [
            'Quem você é e por que confiar em você (formação, experiência, números).',
            'Os serviços ou produtos, explicados com as palavras que o seu cliente usa.',
            'Depoimentos e fotos reais.',
            'As dúvidas mais comuns que você responde no WhatsApp: elas viram a seção de perguntas frequentes.',
          ],
        ],
      },
      {
        h2: '5. Design: identidade antes de tudo',
        body: [
          'O visitante decide em poucos segundos se fica. Um layout com a sua identidade, boas fotos e textos curtos passa mais confiança do que qualquer efeito. No meu processo, o design é aprovado por você antes de qualquer linha de código.',
        ],
      },
      {
        h2: '6. Desenvolvimento pensando no celular',
        body: [
          'A maioria das visitas vem do celular. O site precisa abrir rápido no 4G, ter botões fáceis de tocar e o WhatsApp sempre à mão. Sites feitos em código próprio costumam ser bem mais leves do que os montados em construtores com muitos plugins.',
        ],
      },
      {
        h2: '7. Prepare para o Google',
        body: [
          'Título e descrição em cada página, textos com os termos que as pessoas buscam, imagens com descrição, sitemap enviado ao Google Search Console e dados estruturados. Isso é o básico; o guia [como aparecer no Google](/como-aparecer-no-google) mostra o que fazer depois.',
        ],
      },
      {
        h2: '8. Publique, meça e ajuste',
        body: [
          'Com o site no ar, acompanhe as visitas e os contatos. Uma troca de título ou de foto no topo pode mudar muito o resultado. Site bom é site que continua sendo melhorado.',
          'Se preferir que alguém cuide disso de ponta a ponta, conheça minha página de [criação de sites](/criacao-de-sites).',
        ],
      },
    ],
  },
  {
    slug: '/landing-page-ou-site-institucional',
    category: 'Comparativo',
    h1: 'Landing page ou site institucional: qual escolher para o seu negócio?',
    lead: 'Os dois são páginas na internet, mas têm trabalhos diferentes. Escolher o formato certo economiza dinheiro e traz mais clientes. Veja a diferença na prática e quando usar cada um.',
    readMin: 5,
    published: '2026-12-07',
    updated: '2026-12-07',
    sections: [
      {
        h2: 'O que é uma landing page',
        body: [
          'Uma página única com um objetivo só: fazer o visitante chamar no WhatsApp, preencher um formulário ou comprar. Não tem menu que distrai. A ordem das seções é pensada para responder dúvidas e levar ao botão.',
          'Exemplo real: a landing page da [Hmae Advocacia](/site-para-advogados) foi feita para campanhas no Google Ads e leva o visitante direto para uma consulta.',
        ],
      },
      {
        h2: 'O que é um site institucional',
        body: [
          'Um conjunto de páginas que apresenta o negócio inteiro: quem somos, serviços, equipe, blog e contato. Ele constrói autoridade e aparece em mais buscas no Google, porque cada página pode mirar um assunto diferente.',
        ],
      },
      {
        h2: 'Quando escolher landing page',
        body: [
          [
            'Você vai investir em anúncios (Google, Instagram, Facebook).',
            'Está lançando um produto, curso ou evento.',
            'Tem uma oferta principal e quer medir exatamente quantos contatos ela gera.',
            'Precisa de algo no ar rápido e com orçamento menor.',
          ],
        ],
      },
      {
        h2: 'Quando escolher site institucional',
        body: [
          [
            'Você oferece vários serviços diferentes (ex.: várias áreas do direito, várias especialidades).',
            'Quer aparecer no Google sem pagar por anúncio, com conteúdo e blog.',
            'Precisa passar credibilidade para empresas e clientes maiores.',
          ],
        ],
      },
      {
        h2: 'Dá para ter os dois?',
        body: [
          'Dá, e muitas vezes é o melhor caminho: o site institucional como casa da marca e landing pages para cada campanha. A [Mundo Pro Viagens](/site-para-agencia-de-viagens) tem um site principal e uma landing page para cada roteiro.',
          'Se ainda estiver em dúvida, me conta o seu objetivo e eu indico o formato. Os valores de cada um estão em [planos e valores](/criacao-de-sites#planos).',
        ],
      },
    ],
  },
  {
    slug: '/preciso-de-site-se-tenho-instagram',
    category: 'Estratégia',
    h1: 'Preciso de um site se já tenho Instagram?',
    lead: 'O Instagram é ótimo para ser lembrado. O site é onde você é encontrado e escolhido. Veja por que os dois se completam e o que o site faz que a rede social não faz.',
    readMin: 4,
    published: '2026-12-07',
    updated: '2026-12-07',
    sections: [
      {
        h2: 'Quem procura no Google não está no seu perfil',
        body: [
          'Quando alguém precisa de um psicólogo, um advogado ou uma loja, abre o Google e digita o que precisa. Perfis de Instagram raramente aparecem nessas buscas. Um site com as palavras certas aparece, e pega a pessoa no momento em que ela já quer contratar.',
        ],
      },
      {
        h2: 'O perfil não é seu, o site é',
        body: [
          'Mudanças no algoritmo derrubam o alcance de um dia para o outro, e contas podem ser bloqueadas ou invadidas. O site, com domínio no seu nome, é um endereço que ninguém tira de você.',
        ],
      },
      {
        h2: 'O site explica e convence melhor',
        body: [
          'No feed a informação fica espalhada entre posts. No site o cliente encontra, em um só lugar, serviços, valores ou formas de atendimento, depoimentos, perguntas frequentes e o botão de contato. Menos perguntas repetidas no direct, mais contatos prontos para fechar.',
        ],
      },
      {
        h2: 'Credibilidade',
        body: [
          'Muitas pessoas pesquisam o profissional antes de chamar. Um site bem feito, com domínio próprio e e-mail profissional, passa uma imagem de negócio estabelecido. Isso pesa muito em áreas como saúde e direito.',
        ],
      },
      {
        h2: 'Como usar os dois juntos',
        body: [
          [
            'Link do site na bio, apontando para a página mais importante.',
            'Posts que levam para artigos ou páginas de serviço do site.',
            'Site com os botões do Instagram e do WhatsApp sempre visíveis.',
          ],
          'Para começar sem gastar muito, uma one page já resolve. Veja os [planos](/criacao-de-sites#planos) ou exemplos para [profissionais de saúde](/site-para-medicos-e-psicologos).',
        ],
      },
    ],
  },
  {
    slug: '/como-aparecer-no-google',
    category: 'SEO',
    h1: 'Como fazer meu site aparecer no Google: guia prático de SEO para pequenos negócios',
    lead: 'Aparecer no Google sem pagar anúncio é possível, mas não é mágica nem acontece em uma semana. Estes são os passos que mais fazem diferença para pequenos negócios, em ordem de prioridade.',
    readMin: 10,
    published: '2026-12-07',
    updated: '2026-12-07',
    sections: [
      {
        h2: '1. Cadastre o site no Google Search Console',
        body: [
          'O Search Console é a ferramenta gratuita do Google que mostra se o site está indexado, por quais buscas ele aparece e se há algum erro. Envie o sitemap (seusite.com.br/sitemap.xml) e peça a indexação das páginas principais.',
        ],
      },
      {
        h2: '2. Crie o Perfil da Empresa no Google',
        body: [
          'Para buscas com cidade ou "perto de mim", o Perfil da Empresa (antigo Google Meu Negócio) é o fator mais importante. Preencha tudo, escolha a categoria certa, coloque o link do site e peça avaliações aos clientes. Mesmo quem atende online pode criar o perfil como área de atendimento.',
        ],
      },
      {
        h2: '3. Uma página para cada serviço',
        body: [
          'O Google mostra páginas, não sites. Se você faz três serviços diferentes, tenha uma página para cada um, com título e texto usando as palavras que o cliente digita. "Advogado trabalhista em Belo Horizonte" é uma busca; "Direito" não é.',
        ],
      },
      {
        h2: '4. Título e descrição de cada página',
        body: [
          'O título (aquele texto azul no resultado da busca) deve dizer o que a página oferece e, se fizer sentido, a cidade. A descrição deve convencer o clique. São os dois textos que mais influenciam se a pessoa entra no seu site ou no do concorrente.',
        ],
      },
      {
        h2: '5. Velocidade e celular',
        body: [
          'Sites lentos perdem posição e perdem visitante. Imagens em formato moderno (WebP), código leve e nada de dezenas de plugins. Teste o seu no PageSpeed Insights do Google.',
        ],
      },
      {
        h2: '6. Conteúdo que responde dúvidas',
        body: [
          'Artigos que respondem perguntas reais dos seus clientes ("quanto custa", "como funciona", "qual a diferença") trazem visitas o ano todo e mostram autoridade. Uma seção de perguntas frequentes em cada página de serviço também ajuda, e o Google pode exibir essas respostas direto no resultado.',
        ],
      },
      {
        h2: '7. Links de outros sites',
        body: [
          'Cada site confiável que aponta para o seu é um voto de confiança. Comece pelo simples: perfis nas redes, diretórios do seu setor, parceiros, associações e sites de clientes e fornecedores.',
        ],
      },
      {
        h2: 'Como descobrir o que o seu cliente digita',
        body: [
          'Não adianta escrever "soluções jurídicas integradas" se o cliente busca "advogado trabalhista". Três jeitos gratuitos de descobrir as palavras certas:',
          [
            '**Autocompletar do Google:** comece a digitar o seu serviço e veja as sugestões. Elas vêm de buscas reais.',
            '**"As pessoas também perguntam" e "Pesquisas relacionadas":** no meio e no fim da página de resultados. Cada pergunta ali é um assunto para uma seção ou um artigo.',
            '**Search Console:** depois de algumas semanas no ar, o relatório de Desempenho mostra por quais buscas o seu site já aparece. Reforce essas palavras no título e no texto.',
          ],
        ],
      },
      {
        h2: 'SEO local: para quem atende na sua cidade',
        body: [
          'Se você atende presencialmente, coloque a cidade e o bairro no título das páginas principais, no texto e no rodapé. Use exatamente o mesmo nome, endereço e telefone no site, no Perfil da Empresa no Google e nas redes sociais: o Google cruza essas informações. Se atende online, diga isso com todas as letras ("atendimento online para todo o Brasil"), porque também é uma busca comum.',
        ],
      },
      {
        h2: 'Erros comuns que escondem o site do Google',
        body: [
          [
            '**Página bloqueada sem querer:** uma marcação "noindex" esquecida do período de testes impede a indexação. O Search Console avisa.',
            '**Texto dentro de imagem:** banners com todo o conteúdo escrito na arte são bonitos, mas o Google não lê bem. O texto importante precisa ser texto de verdade.',
            '**O mesmo título em todas as páginas:** cada página precisa de um título único dizendo do que ela trata.',
            '**Site lento no celular:** imagens enormes e plugins demais derrubam a nota de velocidade.',
            '**Conteúdo copiado:** texto igual ao de outro site não ganha posição. Escreva com as suas palavras e a sua experiência.',
            '**Sem HTTPS:** o cadeado no navegador é obrigatório hoje. Sem ele, o navegador avisa que o site "não é seguro".',
          ],
        ],
      },
      {
        h2: 'Checklist rápido para conferir hoje',
        body: [
          [
            'O site aparece quando busco site:seudominio.com.br no Google?',
            'Cada página tem um título e uma descrição únicos?',
            'O sitemap foi enviado no Search Console?',
            'O Perfil da Empresa no Google tem o link do site?',
            'O site abre em menos de 3 segundos no celular?',
            'Cada serviço tem a própria página, com as palavras que o cliente usa?',
            'Existe pelo menos uma página respondendo as dúvidas mais comuns?',
          ],
        ],
      },
      {
        h2: 'Quanto tempo demora?',
        body: [
          'Para buscas pouco disputadas, algumas semanas. Para termos concorridos, meses. O que acelera é ter uma base técnica bem feita desde o início, e é assim que eu entrego cada [site](/criacao-de-sites): SEO técnico, sitemap, dados estruturados e Search Console configurado.',
        ],
      },
    ],
    faq: [
      ['Pagar anúncio no Google ajuda a aparecer no orgânico?', 'Não diretamente. Anúncio e resultado orgânico são separados. O anúncio traz visitas enquanto você paga; o SEO constrói visitas que continuam vindo sem custo por clique.'],
      ['Alguém pode garantir o primeiro lugar no Google?', 'Não. Ninguém controla o algoritmo do Google. Desconfie de quem promete posição garantida. O que dá para garantir é uma base técnica correta e conteúdo bem feito.'],
      ['Preciso postar no blog toda semana?', 'Não. Poucos artigos bons, que respondem dúvidas reais dos seus clientes, valem mais do que muitos posts rasos. Um por mês já faz diferença.'],
      ['Instagram ajuda no SEO?', 'Pouco, de forma direta. Mas o link do site no perfil e nas publicações traz visitas e ajuda as pessoas a buscarem pelo seu nome, o que é um bom sinal.'],
    ],
  },
  {
    slug: '/migrar-site-do-wix-wordpress-ou-canva',
    category: 'Migração',
    h1: 'Vale a pena sair do Wix, WordPress ou Canva? Quando migrar para um site próprio',
    lead: 'Construtores de site são ótimos para começar. Mas chega uma hora em que o site fica lento, caro ou limitado. Veja os sinais de que é hora de migrar e como fazer isso sem perder o que você já conquistou no Google.',
    readMin: 5,
    published: '2026-12-07',
    updated: '2026-12-07',
    sections: [
      {
        h2: 'Sinais de que é hora de migrar',
        body: [
          [
            'O site demora para abrir no celular.',
            'Você paga mensalidade de plataforma, de plugins e de tema, e o valor só sobe.',
            'Não consegue fazer o layout ou a função que precisa.',
            'O site aparece mal no Google, mesmo com bom conteúdo.',
            'Atualizações de plugin quebram o site ou abrem brechas de segurança.',
          ],
        ],
      },
      {
        h2: 'Casos reais de migração',
        body: [
          [
            '**Do Canva para código próprio:** o site da Dra. Raiane Fonseca, cardiologista, saiu do Canva para um site próprio com pixel de rastreamento e foco em captação de pacientes pelo Google Ads. Veja [sites para médicos e psicólogos](/site-para-medicos-e-psicologos).',
            '**Do construtor da GoDaddy para solução própria:** a Nova Traduções, com mais de 15 anos de mercado, ganhou um site novo com melhor desempenho.',
            '**Do WordPress para produto próprio:** o portal Reevi ganhou um painel administrativo feito do zero, sob medida para a rotina da equipe.',
          ],
        ],
      },
      {
        h2: 'Como migrar sem perder posição no Google',
        body: [
          [
            '**Mapeie as páginas antigas** que recebem visitas (o Search Console mostra).',
            '**Mantenha os endereços** sempre que possível. Quando mudar, configure redirecionamento 301 do endereço antigo para o novo.',
            '**Leve o conteúdo que funciona:** textos que já ranqueiam devem ser melhorados, não apagados.',
            '**Envie o novo sitemap** e acompanhe os erros no Search Console nas semanas seguintes.',
          ],
        ],
      },
      {
        h2: 'Vou conseguir editar o site depois?',
        body: [
          'Dá para ter um painel simples para editar textos, fotos, produtos ou posts, só com o que você usa no dia a dia. Foi o que a ASIO ganhou na [loja virtual](/loja-virtual) e o Reevi no portal.',
          'Quer saber se vale a pena migrar o seu? Me manda o link do site atual que eu te digo o que mudaria. Ou veja os [planos de criação de sites](/criacao-de-sites#planos).',
        ],
      },
    ],
  },
];

/** Conteúdo do guia. As rotas vêm do seo.json (`kind: "article"`), então cada uma precisa ter conteúdo aqui. */
export function articleBySlug(slug: string): Article {
  const article = articles.find(a => a.slug === slug);
  if (!article) throw new Error(`Sem conteúdo para o guia ${slug} (ver features/blog/articles.ts)`);
  return article;
}
