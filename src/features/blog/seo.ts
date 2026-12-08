import { pageUrl } from '@/seo/useSeo';
import { routes } from '@/seo/routes';
import seo from '@/seo/seo.json';
import type { Article } from './articles';

const person = { '@id': `${seo.siteUrl}/#person` };
const image = `${seo.siteUrl}${seo.ogImage.path}`;

/** Dados estruturados de um guia: BlogPosting (autora, datas), trilha e, se houver, perguntas frequentes. */
export function articleJsonLd(a: Article) {
  const url = pageUrl(a.slug, 'pt');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: a.h1,
        description: routes[a.slug].description.pt,
        articleSection: a.category,
        inLanguage: 'pt-BR',
        datePublished: a.published,
        dateModified: a.updated,
        author: person,
        publisher: person,
        image,
        url,
        mainEntityOfPage: url,
        isPartOf: { '@id': `${pageUrl('/blog', 'pt')}#blog` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: seo.siteName, item: pageUrl('/', 'pt') },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: pageUrl('/blog', 'pt') },
          { '@type': 'ListItem', position: 3, name: a.h1, item: url },
        ],
      },
      ...(a.faq ? [{
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: a.faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })),
      }] : []),
    ],
  };
}

/** Dados estruturados da página /blog: o blog e a lista de guias. */
export function blogJsonLd(items: Article[]) {
  const url = pageUrl('/blog', 'pt');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${url}#blog`,
        name: 'Blog Geovanna Moura',
        description: routes['/blog'].description.pt,
        url,
        inLanguage: 'pt-BR',
        author: person,
        blogPost: items.map(a => ({ '@type': 'BlogPosting', headline: a.h1, url: pageUrl(a.slug, 'pt'), datePublished: a.published, author: person })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: seo.siteName, item: pageUrl('/', 'pt') },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
        ],
      },
    ],
  };
}
