import { useMessages } from '@/i18n/useMessages';
import { useNow } from '@/shared/hooks/useNow';
import { fill, promoDaysLeft } from '@/features/services/data';

/** Faixa animada no topo da página chamando para a promoção. `href` aponta para os planos (âncora ou outra página). */
export function PromoBar({ href }: { href: string }) {
  const t = useMessages().promo;
  const days = promoDaysLeft(useNow());
  return (
    <a href={href} className="pr-bar">
      <span className="pr-bar-badge pf-pixel">{t.badge}</span>
      <span className="pr-bar-text">{t.bar}</span>
      <span className="pr-bar-days pf-mono">{days > 0 ? fill(t.barDays, days) : t.barLastDay}</span>
      <span className="pr-bar-cta">{t.barCta} →</span>
    </a>
  );
}
