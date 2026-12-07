import type { Lang } from '@/i18n/LanguageContext';
import seo from './seo.json';

export const LANGS: Lang[] = ['pt', 'en', 'es'];

type Localized = { pt: string } & Partial<Record<Lang, string>>;
export type RouteInfo = {
  /** Idiomas em que a página existe. Sem o campo, existe nos três. As páginas por segmento são só em português. */
  langs?: Lang[];
  /** Nome curto da página por segmento (links do rodapé e "também faço sites para"). */
  label?: string;
  sitemap: { changefreq: string; priority: string };
  title: Localized;
  description: Localized;
};

/** seo.routes com tipo uniforme (no JSON, as rotas só em português não têm en/es). */
export const routes = seo.routes as Record<string, RouteInfo>;

export const routeLangs = (route: string): Lang[] => routes[route].langs ?? LANGS;

/** Páginas por segmento (as que têm `label`), na ordem do seo.json. */
export const segmentLinks = Object.entries(routes)
  .filter(([, r]) => r.label)
  .map(([to, r]) => ({ to, label: r.label as string }));
