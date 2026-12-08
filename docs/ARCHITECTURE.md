# Arquitetura

Site estático (sem servidor) em React 18 + TypeScript + Vite. Rotas com `react-router`; CSS próprio escopado em `.pf`; ícones `lucide-react`. São só 5 dependências de produção.

## Camadas (as dependências só apontam para dentro)

```
src/
  app/        composição: provedores e rotas
  pages/      uma página por rota (só orquestram: hooks de página + seções)
  features/   uma pasta por funcionalidade
    home/       seções da home (hero, about, story, mobile, projects, case-study, process, evolution, stack, reviews, contact)
    projects/   catálogo, filtros, grade, lista e modal da página /projects
    services/   planos, promoção (faixa + seção da home) e a página /criacao-de-sites (hero, incluso, segmentos, FAQ, JSON-LD)
    scheduling/ modal de agendamento (Google Calendar)
  shared/     reaproveitável, sem regra de negócio
    ui/         SectionTitle, PixelLabel, IconTile, MarqueeStrip, LangSwitch, SubpageHeader
    hooks/      useModal, useMediaQuery, useCycle, useFollowPointer, useReducedMotion
    motion/     usePageMotion + um módulo por efeito (loops, scroll, pointer, reveal, particles)
    lib/        funções puras pequenas
  i18n/       LanguageContext, useMessages e os textos (um arquivo por idioma)
  seo/        seo.json (fonte única) e useSeo
  data/       dados puros (projetos, certificados, depoimentos, contato)
  services/   integrações externas (WhatsApp)
  styles/     base.css (reset), fonts.css, portfolio.css (home e projetos), scheduling.css, services.css (promoção e /criacao-de-sites)
scripts/      seo-head.mjs (gera o <head>) e postbuild.mjs (páginas por rota, 404, sitemap)
```

Regras:

1. `data/` e `i18n/messages` não importam componentes.
2. `features/*` não importam umas das outras; o que for comum sobe para `shared/`.
3. Componentes de apresentação não mexem no DOM diretamente: animação e observers ficam em hooks (`shared/motion`). Os componentes só marcam elementos com `data-pf="..."`, `data-reveal`, `data-tilt`, etc.
4. Todo texto visível vem de `i18n/messages`. O tipo `Messages` é derivado do `pt.ts`. Exceção: as páginas por segmento (`features/services/niches.ts`) e os guias do blog (`features/blog/articles.ts`) só existem em português e guardam o próprio texto.
5. Imports entre pastas usam o alias `@/` (= `src/`).

## Movimento

`usePageMotion(rootRef, motion, onSection, lang)` liga tudo de uma vez numa página. Cada efeito é um módulo que recebe um `Scope` (raiz + helpers) e devolve a função que o desfaz:

- `loops` marquees, flutuação, giro · `scroll` progresso/XP, parallax, manifesto, trilho horizontal · `pointer` tilt 3D, ímãs, confete · `reveal` entrada no scroll, contadores, títulos letra a letra, seção ativa.

Com `prefers-reduced-motion`, `motion` vira `false` e só o essencial roda (progresso, HUD, barras).

## SEO

- `src/seo/seo.json` é a fonte única de title/description por rota e idioma.
- No build, `scripts/seo-head.mjs` escreve o `<head>` (canonical, hreflang, Open Graph, Twitter, JSON-LD) em `index.html`; `scripts/postbuild.mjs` gera `projects.html`, `404.html`, redirecionamentos das páginas antigas (páginas HTML de apoio + 301 reais em `dist/_redirects` para o Netlify e num bloco gerado do `.htaccess` para a Hostinger) e o `sitemap.xml` (com `lastmod` e alternates de idioma).
- **Pré-renderização:** `npm run build` (`scripts/build.mjs`) faz o build do navegador, depois um build SSR de `src/entry-server.tsx`, e o `postbuild` renderiza cada rota do `seo.json` dentro do `<div id="root">`. Buscadores e IAs recebem o conteúdo completo sem rodar JavaScript; no navegador, `main.tsx` usa `hydrateRoot`. Para a hidratação bater, o primeiro render precisa ser igual ao do build: hooks de navegador usam `useSyncExternalStore` com valor de servidor (`useMediaQuery`, `useNow` com `__BUILD_TIME__`) e o idioma começa sempre em português (EN/ES carregam num efeito). O `entry-server` remove bytes nulos que o React 18 deixa quando um acento cai na divisa do buffer.
- Em runtime, `useSeo` mantém title, canonical, hreflang e `<html lang>` em dia ao trocar de rota/idioma. Os dados estruturados de cada página (`CollectionPage`, `Service`, `FAQPage`, `BreadcrumbList`) ficam no corpo via `<JsonLd>`, então já saem no HTML pré-renderizado.
- Rotas com `"langs": ["pt"]` no `seo.json` só têm hreflang pt-BR + x-default (head, `useSeo` e sitemap). `"kind"` diz o que a rota é: `segment` (página por segmento) ou `article` (guia do blog); `"label"` é o nome curto nos links. As rotas desses dois tipos saem sozinhas do `seo.json` (`segmentLinks` e `articleLinks` em `src/seo/routes.ts`).
- `public/llms.txt` resume serviços, preços e páginas para assistentes de IA; `robots.txt` libera explicitamente os robôs de busca de IA.
- Idioma: `?lang=en|es` na URL > preferência salva > português. O idioma do navegador **não** é usado de propósito (buscadores precisam ver sempre o mesmo conteúdo em `/`).

## Performance

- Fontes self-hosted (`@fontsource`), só subconjuntos latin/latin-ext, com fontes "reserva" de métricas calibradas: troca de fonte sem mover o layout (CLS 0).
- Nenhum recurso de terceiros em tempo de execução (ícones de tecnologia em `public/icons/tech`).
- Code splitting: `/projects`, 404, modais e os textos de EN/ES são baixados só quando necessários.
- `source-assets/` guarda os originais PNG/JPG; só `.webp` vai para `public/`.
- Preloads de fonte/imagem foram testados e **pioraram** o primeiro desenho em rede lenta (competem com o JS); por isso não existem.

## Qualidade

`npm run check` = `tsc` + ESLint (TypeScript + regras de hooks) + build. Modais seguem o padrão de acessibilidade (`useModal`: foco preso, Esc, foco devolvido), há link "pular para o conteúdo", `<main>`, ordem de títulos válida e contraste AA nos textos (tokens `--neon-ink` e `--neon-deep`).

## Promoção e página de serviço

- `features/services/data.ts` guarda os planos (preço normal e promocional) e `PROMO_END`. Enquanto a data não passa, a home mostra a faixa do topo e a seção `#promo`, e `/criacao-de-sites` mostra o preço promocional. Depois, a promoção some sozinha e os planos voltam ao preço normal: nada precisa ser removido à mão.
- Cada plano abre o WhatsApp com o nome e o preço na mensagem (`planWhatsAppUrl`).
- `/criacao-de-sites` é a página pensada para busca ("criar site", "fazer site", "desenvolvedora de sites"): H1 e textos com essas palavras, FAQ com `FAQPage`, `Service` com `Offer` em BRL e trilha (`BreadcrumbList`). O `<head>` global ainda tem um `ProfessionalService`.

## Páginas por segmento

- `/site-para-medicos-e-psicologos`, `/site-para-advogados`, `/site-para-agencia-de-viagens`, `/loja-virtual` e `/landing-page` miram buscas como "site para advogado" ou "criar loja virtual". Só em português: ficam dentro de `<PortugueseOnly>` e sem o seletor de idioma.
- Conteúdo em `features/services/niches.ts` (motivos, checklist, FAQ, mensagem do WhatsApp). Os cases vêm do catálogo `data/projects.ts` pela imagem, então descrição, link e depoimento ficam em um lugar só.
- Para criar outra: adicione a rota no `seo.json` (com `langs` e `label`) e o conteúdo em `niches.ts` com o mesmo `slug`. A rota, o sitemap, o rodapé e os links entre páginas saem sozinhos.
- `plans: false` esconde os planos de site e os preços do JSON-LD (usado na loja virtual, que tem orçamento próprio).

## Blog

- `/blog` lista os guias; cada guia fica na raiz (`/quanto-custa-um-site`), sem `/blog/` no caminho, para não haver pasta e arquivo com o mesmo nome no Netlify e no Apache.
- Conteúdo em `features/blog/articles.ts`: seções com parágrafos e listas; `[texto](/rota)` vira link interno e `**texto**` vira negrito (`RichText`). Cada guia gera `BlogPosting`, `BreadcrumbList` e, se tiver `faq`, `FAQPage`.
- Para publicar um guia: rota no `seo.json` com `"kind": "article"`, `"langs": ["pt"]` e `"label"`, e o conteúdo em `articles.ts` com o mesmo `slug`. Rota, sitemap e links de "Leia também" saem sozinhos; atualize também o `public/llms.txt`.
