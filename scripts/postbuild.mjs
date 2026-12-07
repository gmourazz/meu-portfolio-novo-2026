// Roda depois dos dois builds do Vite (navegador + pré-renderização, ver scripts/build.mjs): gera uma página
// HTML por rota com o <head> de SEO e o conteúdo já renderizado (buscadores e IAs leem sem rodar JavaScript),
// redirecionamentos das páginas antigas, 404.html e o sitemap.xml com data de atualização.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { seo, renderHead, pageUrl, alternatesOf } from './seo-head.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const read = f => readFileSync(join(dist, f), 'utf8');
const write = (f, content) => { writeFileSync(join(dist, f), content); console.log('  +', f); };
const BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;

const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url));
const { render } = await import(join(ssrDir, 'entry-server.js'));

const home = read('index.html');
if (!BLOCK.test(home)) throw new Error('dist/index.html sem bloco de SEO: o plugin seo-head rodou?');
const ROOT = '<div id="root"></div>';
if (!home.includes(ROOT)) throw new Error('dist/index.html sem <div id="root"></div>');
const withBody = async (html, url) => html.replace(ROOT, `<div id="root">${await render(url)}</div>`);

// 1) uma página HTML por rota, com o conteúdo pré-renderizado (projects.html é servido em /projects pelo host)
for (const route of Object.keys(seo.routes)) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  write(file, await withBody(home.replace(BLOCK, renderHead(route, 'pt')), route));
}

// 2) 404 real: noindex, com a página "não encontrada" já desenhada
write('404.html', await withBody(home.replace(BLOCK, `<!--seo:start-->
    <title>404 | Geovanna Moura</title>
    <meta name="robots" content="noindex, follow" />
    <!--seo:end-->`), '/404'));

// 3) páginas antigas: redirecionamento instantâneo para a seção equivalente da home
for (const [from, to] of Object.entries(seo.legacyRedirects)) {
  write(`${from.slice(1)}.html`, `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Geovanna Moura</title>
    <meta name="robots" content="noindex" />
    <link rel="canonical" href="${seo.siteUrl}/" />
    <meta http-equiv="refresh" content="0; url=${to}" />
  </head>
  <body><a href="${to}">Geovanna Moura</a></body>
</html>
`);
}

// 3b) 301 de verdade nos hosts que suportam: Netlify (_redirects, com ! para valer mesmo com o .html existente) e Apache (.htaccess)
write('_redirects', Object.entries(seo.legacyRedirects).map(([from, to]) => `${from} ${to} 301!`).join('\n') + '\n');
const LEGACY = /# legacy-redirects:start[\s\S]*?# legacy-redirects:end/;
const htaccess = read('.htaccess');
if (!LEGACY.test(htaccess)) throw new Error('dist/.htaccess sem o bloco legacy-redirects');
write('.htaccess', htaccess.replace(LEGACY, `# legacy-redirects:start\n${Object.entries(seo.legacyRedirects)
  .map(([from, to]) => `RewriteRule ^${from.slice(1)}/?$ ${to} [R=301,NE,L]`).join('\n')}\n# legacy-redirects:end`));

// 4) sitemap com alternates de idioma
const today = new Date().toISOString().slice(0, 10);
const urls = Object.entries(seo.routes).map(([route, { sitemap }]) => {
  const alts = alternatesOf(route)
    .map(([hl, href]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${href}" />`).join('\n');
  return `  <url>
    <loc>${pageUrl(route, 'pt')}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${sitemap.changefreq}</changefreq>
    <priority>${sitemap.priority}</priority>
${alts}
  </url>`;
}).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`);

// o bundle de pré-renderização só serve para este script
rmSync(ssrDir, { recursive: true, force: true });
