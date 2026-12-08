import type { Lang } from '@/i18n/LanguageContext';
import seo from './seo.json';

export const LANGS: Lang[] = ['pt', 'en', 'es'];

type Localized = { pt: string } & Partial<Record<Lang, string>>;
export type RouteInfo = {
  /** Idiomas em que a página existe. Sem o campo, existe nos três. As páginas por segmento são só em português. */
  langs?: Lang[];
  /** `segment`: página por segmento (/site-para-...). `article`: guia do blog. */
  kind?: 'segment' | 'article';
  /** Nome curto usado nos links (rodapé, "também faço sites para", "leia também"). */
  label?: string;
  sitemap: { changefreq: string; priority: string };
  title: Localized;
  description: Localized;
};

/** seo.routes com tipo uniforme (no JSON, as rotas só em português não têm en/es). */
export const routes = seo.routes as Record<string, RouteInfo>;

export const routeLangs = (route: string): Lang[] => routes[route].langs ?? LANGS;

const linksOf = (kind: RouteInfo['kind']) => Object.entries(routes)
  .filter(([, r]) => r.kind === kind)
  .map(([to, r]) => ({ to, label: r.label ?? r.title.pt }));

/** Páginas por segmento, na ordem do seo.json. */
export const segmentLinks = linksOf('segment');

/** Guias do blog, na ordem do seo.json. */
export const articleLinks = linksOf('article');
