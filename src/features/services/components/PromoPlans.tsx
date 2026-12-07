import { useMessages } from '@/i18n/useMessages';
import { fill, formatBRL, planWhatsAppUrl, plans } from '@/features/services/data';

/** Grade 2×2 de planos. Cada card abre o WhatsApp com o plano escolhido na mensagem. */
export function PromoPlans({ promo }: { promo: boolean }) {
  const t = useMessages().promo;
  return (
    <div className="pr-plans">
      {plans.map((plan, i) => {
        const name = t.plans[plan.id];
        const price = promo ? plan.promoPrice : plan.price;
        return (
          <a
            key={plan.id}
            href={planWhatsAppUrl(promo ? t.wa : t.waRegular, name, price)}
            target="_blank"
            rel="noopener noreferrer"
            data-tilt
            data-reveal
            className={`pr-plan ${plan.featured ? 'pr-plan--hot' : ''}`}
          >
            {plan.featured && <span className="pr-hot">{t.hot}</span>}
            <span className="pr-plan-meta">({String(i + 1).padStart(2, '0')}) · {fill(t.units[plan.unit], plan.limit)}</span>
            <h3>{name}</h3>
            <div className="pr-price-row">
              <div>
                {plan.from && <span className="pr-from">{t.from}</span>}
                <span className="pr-price">
                  <small>R$</small>
                  <span data-count={price} data-group>{formatBRL(price)}</span>
                </span>
              </div>
              {promo && <s className="pr-was"><span className="pf-sr">{t.was} </span>R$ {formatBRL(plan.price)}</s>}
            </div>
            <span className="pr-cta">{t.cta} <span aria-hidden>↗</span></span>
          </a>
        );
      })}
    </div>
  );
}
