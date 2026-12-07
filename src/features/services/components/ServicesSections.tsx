import { SectionTitle } from '@/shared/ui/SectionTitle';
import { IconTile } from '@/shared/ui/IconTile';
import { useMessages } from '@/i18n/useMessages';
import { PixelLabel } from '@/shared/ui/PixelLabel';
import { includedIcons, nicheChipLinks } from '@/features/services/data';
import { Link } from 'react-router';
import { useLang } from '@/i18n/LanguageContext';
import { PromoPlans } from './PromoPlans';

/** "O que vem no seu site": recursos incluídos em todos os planos. */
export function ServicesIncluded() {
  const t = useMessages().services;
  return (
    <section className="sv-section">
      <div className="pf-wrap">
        <SectionTitle top={t.includedTitle[0]} bottom={t.includedTitle[1]} />
        <ul className="sv-included">
          {t.included.map(([title, desc], i) => (
            <li key={title} data-reveal className="pf-card pf-card--soft">
              <IconTile icon={includedIcons[i]} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Segmentos atendidos: ajuda o visitante a se reconhecer (e o Google a entender para quem é o serviço). */
export function ServicesNiches() {
  const t = useMessages().services;
  const { lang } = useLang();
  return (
    <section className="sv-section sv-niches">
      <div className="pf-wrap">
        <div className="pf-head">
          <SectionTitle top={t.nichesTitle[0]} bottom={t.nichesTitle[1]} />
          <p className="pf-sub sv-sub">{t.nichesSub}</p>
        </div>
        <ul className="sv-chips">
          {t.niches.map((n, i) => {
            const to = nicheChipLinks[i];
            return <li key={n} data-reveal>{to && lang === 'pt' ? <Link to={to}>{n}</Link> : <span>{n}</span>}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}

/** Perguntas frequentes em <details>: abre sem JavaScript e alimenta o FAQPage dos dados estruturados. */
export function ServicesFaq({ items }: { items?: [string, string][] }) {
  const t = useMessages().services;
  return (
    <section id="faq" className="sv-section">
      <div className="pf-wrap">
        <SectionTitle top={t.faqTitle[0]} bottom={t.faqTitle[1]} />
        <div className="sv-faq">
          {(items ?? t.faq).map(([q, a], i) => (
            <details key={q} data-reveal open={i === 0}>
              <summary><h3>{q}</h3><span aria-hidden>+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Planos e valores (com a promoção aplicada enquanto ela valer). */
export function ServicesPlans({ promo }: { promo: boolean }) {
  const t = useMessages();
  return (
    <section id="planos" className="sv-section">
      <div className="pf-wrap">
        <div className="pf-head">
          <SectionTitle top={t.services.plansTitle[0]} bottom={t.services.plansTitle[1]} />
          <p className="pf-sub sv-sub">{promo ? `${t.promo.eyebrow}: ${t.promo.footer[1]}. ` : ''}{t.services.plansSub}</p>
        </div>
        <PromoPlans promo={promo} />
        {promo && (
          <div className="pr-bonus" data-reveal>
            <span className="pr-bonus-star" aria-hidden>★</span>
            <div>
              <PixelLabel size={9} tone="neon2">{t.promo.bonusLabel}</PixelLabel>
              <p><strong>{t.promo.bonus}</strong><span>{t.promo.bonusEnd}</span></p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
