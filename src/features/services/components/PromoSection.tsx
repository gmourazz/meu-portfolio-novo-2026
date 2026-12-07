import { Link } from 'react-router';
import { BadgeCheck } from 'lucide-react';
import { useMessages } from '@/i18n/useMessages';
import { PixelLabel } from '@/shared/ui/PixelLabel';
import { useNow } from '@/shared/hooks/useNow';
import { fill, promoDaysLeft } from '@/features/services/data';
import { PromoPlans } from './PromoPlans';

/** Arte da promoção de fim de ano (orbe, anel, planos e bônus), montada em HTML para ser animada e indexável. */
export function PromoSection() {
  const t = useMessages().promo;
  const days = promoDaysLeft(useNow());

  return (
    <section id="promo" className="pr" aria-labelledby="promo-title">
      <div className="pr-panel">
        <div className="pr-grid" />
        <div className="pr-glow" />
        <div data-depth="0.25" className="pf-float pr-float-orb"><div data-bob className="pf-orb" /></div>
        <div data-depth="0.4" className="pf-float pr-float-ring"><div data-spin className="pf-ring" /></div>
        <div data-depth="0.6" className="pf-float pr-float-marble"><div data-bob className="pf-marble" /></div>

        <div className="pr-top">
          <span className="pr-eyebrow pf-mono"><BadgeCheck size={18} className="pf-ok" />{t.eyebrow}</span>
          <span className="pr-badge pf-pixel">{t.badge}</span>
        </div>

        <h2 id="promo-title" className="pr-title" data-reveal>
          {t.title[0]}<br />{t.title[1]}<br />{t.title[2]}<span className="pr-dot">.</span>
        </h2>
        <p className="pr-lead" data-reveal>
          {t.leadPre}<strong>{t.leadStrong}</strong>{t.leadMid}<strong>{t.leadEnd}</strong>
        </p>
        <PixelLabel size={10} tone="neon" style={{ position: 'relative', zIndex: 2 }}>
          ⏳ {days > 0 ? fill(t.barDays, days) : t.barLastDay}
        </PixelLabel>

        <PromoPlans promo />

        <div className="pr-bonus" data-reveal>
          <span className="pr-bonus-star" aria-hidden>★</span>
          <div>
            <PixelLabel size={9} tone="neon2">{t.bonusLabel}</PixelLabel>
            <p><strong>{t.bonus}</strong><span>{t.bonusEnd}</span></p>
          </div>
        </div>

        <div className="pr-foot pf-mono">
          <Link to="/criacao-de-sites">{t.details} →</Link>
          <span>{t.footer[0]} · <strong>{t.footer[1]}</strong></span>
        </div>
      </div>
    </section>
  );
}
