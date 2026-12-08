import type { LucideIcon } from 'lucide-react';
import { BarChart3, Gauge, Globe, Headset, MessageCircle, Palette, Search, Smartphone } from 'lucide-react';
import { buildWhatsAppUrl } from '@/services/whatsapp';

/** Fim da promoção de fim de ano (horário de Brasília). Depois disso a home esconde a promoção e os planos voltam ao preço normal. */
export const PROMO_END = new Date('2026-12-31T23:59:59-03:00');

export type Plan = {
  id: 'onepage' | 'landing' | 'premium' | 'site';
  /** Quantidade de seções ou páginas incluídas. */
  limit: number;
  unit: 'sections' | 'pages';
  price: number;
  promoPrice: number;
  /** Preço "a partir de" (o valor final depende do conteúdo). */
  from?: boolean;
  featured?: boolean;
};

export const plans: Plan[] = [
  { id: 'onepage', limit: 5, unit: 'sections', price: 590, promoPrice: 490 },
  { id: 'landing', limit: 7, unit: 'sections', price: 890, promoPrice: 690, featured: true },
  { id: 'premium', limit: 10, unit: 'sections', price: 1490, promoPrice: 1190 },
  { id: 'site', limit: 20, unit: 'pages', price: 1990, promoPrice: 1590, from: true },
];

export const isPromoActive = (now = Date.now()) => now <= PROMO_END.getTime();

/** Dias inteiros que faltam (0 no último dia). */
export const promoDaysLeft = (now = Date.now()) => Math.max(0, Math.floor((PROMO_END.getTime() - now) / 86_400_000));

export const formatBRL = (value: number) => value.toLocaleString('pt-BR');

/** Link do WhatsApp já com o plano escolhido na mensagem. */
export const planWhatsAppUrl = (template: string, planName: string, price: number) =>
  buildWhatsAppUrl(template.replace('{plan}', planName).replace('{price}', `R$ ${formatBRL(price)}`));

export const fill = (template: string, n: number | string) => template.replace('{n}', String(n));

/** Ícones dos itens "o que vem no seu site", na mesma ordem dos textos em `services.included`. */
export const includedIcons: LucideIcon[] = [Palette, Smartphone, Search, Gauge, MessageCircle, Globe, BarChart3, Headset];

/** Página por segmento de cada chip de `services.niches` (mesma ordem; null quando não há página própria). Os links só aparecem em português. */
export const nicheChipLinks: (string | null)[] = [
  '/site-para-medicos-e-psicologos', '/site-para-medicos-e-psicologos', '/site-para-advogados', '/loja-virtual',
  '/site-para-agencia-de-viagens', '/site-para-arquitetos-e-designers-de-interiores', null, null,
];
