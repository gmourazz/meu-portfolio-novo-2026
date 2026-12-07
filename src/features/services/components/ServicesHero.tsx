import { MessageCircle } from 'lucide-react';
import { SectionTitle } from '@/shared/ui/SectionTitle';
import { PixelLabel } from '@/shared/ui/PixelLabel';
import { useMessages } from '@/i18n/useMessages';
import { WA_URL } from '@/services/whatsapp';

/** Topo da página de criação de sites: H1 com as palavras que as pessoas buscam, chamada e números. */
export function ServicesHero() {
  const t = useMessages().services;
  return (
    <section id="inicio" className="pj-hero sv-hero">
      <div className="pj-hero-glow" />
      <div className="pf-hero-grid" />
      <div data-depth="0.3" className="pf-float" style={{ top: '30%', right: '7%' }}><div data-bob className="pf-orb" /></div>
      <div data-depth="0.5" className="pf-float" style={{ top: '56%', right: '5%' }}><div data-spin className="pf-ring" /></div>

      <div className="pf-wrap pf-rel">
        <PixelLabel tone="neon">{t.kicker}</PixelLabel>
        <SectionTitle as="h1" top={t.title[0]} bottom={t.title[1]} className="sv-h1" />
        <p className="pf-lead sv-lead">{t.lead}</p>
        <div className="sv-ctas">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" data-magnet className="pf-btn-start sv-btn-wa">
            <span>{t.ctaPrimary}</span><span><MessageCircle size={20} /></span>
          </a>
          <a href="#planos" data-magnet className="pf-btn-ghost">{t.ctaSecondary}</a>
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
