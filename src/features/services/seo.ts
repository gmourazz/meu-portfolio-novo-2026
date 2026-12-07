import { pageUrl } from '@/seo/useSeo';
import seo from '@/seo/seo.json';
import type { Lang } from '@/i18n/LanguageContext';
import type { Messages } from '@/i18n/messages';
import { plans } from './data';
import type { Niche } from './niches';

/** Dados estruturados da página de criação de sites: serviço com preços, perguntas frequentes e trilha de navegação. */
export function servicesJsonLd(lang: Lang, t: Messages, promo: boolean) {
  const url = pageUrl('/criacao-de-sites', lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `${t.services.title[0]} ${t.services.title[1]}`,
        serviceType: 'Criação de sites',
        description: t.services.lead,
        url,
        areaServed: { '@type': 'Country', name: 'Brasil' },
        availableLanguage: ['pt-BR', 'en', 'es'],
        provider: { '@id': `${seo.siteUrl}/#person` },
        offers: plans.map(p => ({
          '@type': 'Offer',
          name: t.promo.plans[p.id],
          price: promo ? p.promoPrice : p.price,
          priceCurrency: 'BRL',
          url: `${url}#planos`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: t.services.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: seo.siteName, item: pageUrl('/', lang) },
          { '@type': 'ListItem', position: 2, name: t.services.current, item: url },
        ],
      },
    ],
  };
}

/** Dados estruturados de uma página por segmento (só em português): serviço com preços, perguntas e trilha. */
export function nicheJsonLd(niche: Niche, t: Messages, promo: boolean) {
  const url = pageUrl(niche.slug, 'pt');
  const name = `${niche.title[0]} ${niche.title[1]}`.replace(/,/g, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name,
        serviceType: name,
        description: niche.lead,
        url,
        areaServed: { '@type': 'Country', name: 'Brasil' },
        availableLanguage: 'pt-BR',
        provider: { '@id': `${seo.siteUrl}/#person` },
        ...(niche.plans !== false && {
          offers: plans.map(p => ({
            '@type': 'Offer',
            name: t.promo.plans[p.id],
            price: promo ? p.promoPrice : p.price,
            priceCurrency: 'BRL',
            url: `${url}#planos`,
          })),
        }),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: niche.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: seo.siteName, item: pageUrl('/', 'pt') },
          { '@type': 'ListItem', position: 2, name: 'Criação de sites', item: pageUrl('/criacao-de-sites', 'pt') },
          { '@type': 'ListItem', position: 3, name: niche.short, item: url },
        ],
      },
    ],
  };
}
