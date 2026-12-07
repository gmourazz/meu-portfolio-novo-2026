import { MessageCircle } from 'lucide-react';
import { SectionTitle } from '@/shared/ui/SectionTitle';
import { PixelLabel } from '@/shared/ui/PixelLabel';
import { useMessages } from '@/i18n/useMessages';
import { WA_URL } from '@/services/whatsapp';

type Props = {
  kicker?: string; title?: [string, string]; lead?: string; waHref?: string; className?: string;
  /** Botão secundário [texto, link]. Padrão: ver os planos. */
  secondary?: [string, string];
};

/**
 * Topo da página de criação de sites: H1 com as palavras que as pessoas buscam, chamada e números.
 * As páginas por segmento reaproveitam passando o próprio texto e a mensagem do WhatsApp.
 */
export function ServicesHero({ kicker, title, lead, waHref = WA_URL, className = '', secondary }: Props) {
  const t = useMessages().services;
  const [top, bottom] = title ?? t.title;
  return (
    <section id="inicio" className="pj-hero sv-hero">
      <div className="pj-hero-glow" />
      <div className="pf-hero-grid" />
      <div data-depth="0.3" className="pf-float" style={{ top: '30%', right: '7%' }}><div data-bob className="pf-orb" /></div>
      <div data-depth="0.5" className="pf-float" style={{ top: '56%', right: '5%' }}><div data-spin className="pf-ring" /></div>

      <div className="pf-wrap pf-rel">
        <PixelLabel tone="neon">{kicker ?? t.kicker}</PixelLabel>
        <SectionTitle as="h1" top={top} bottom={bottom} className={`sv-h1 ${className}`} />
        <p className="pf-lead sv-lead">{lead ?? t.lead}</p>
        <div className="sv-ctas">
          <a href={waHref} target="_blank" rel="noopener noreferrer" data-magnet className="pf-btn-start sv-btn-wa">
            <span>{t.ctaPrimary}</span><span><MessageCircle size={20} /></span>
          </a>
          <a href={secondary?.[1] ?? '#planos'} data-magnet className="pf-btn-ghost">{secondary?.[0] ?? t.ctaSecondary}</a>
        </div>
        <dl className="sv-stats">
          {t.stats.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
