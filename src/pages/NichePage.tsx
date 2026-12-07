import { useEffect, useRef } from 'react';
import { SubpageHeader } from '@/shared/ui/SubpageHeader';
import { PromoBar } from '@/features/services/components/PromoBar';
import { ServicesHero } from '@/features/services/components/ServicesHero';
import { ServicesFaq, ServicesPlans } from '@/features/services/components/ServicesSections';
import { NicheCases, NicheChecklist, NicheLinks, NicheWhy } from '@/features/services/components/NicheSections';
import { isPromoActive } from '@/features/services/data';
import { nicheBySlug } from '@/features/services/niches';
import { nicheJsonLd } from '@/features/services/seo';
import { ContactSection, ProcessSection, ReviewsSection } from '@/features/home/sections';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import { usePageMotion } from '@/shared/motion/usePageMotion';
import { useReducedMotion } from '@/shared/hooks/useReducedMotion';
import { useNow } from '@/shared/hooks/useNow';
import { useMessages } from '@/i18n/useMessages';
import { JsonLd } from '@/seo/JsonLd';
import { useSeo, type SeoRoute } from '@/seo/useSeo';

const noop = () => {};

/**
 * Página por segmento (médicos e psicólogos, advogados, agências de viagens, loja virtual, landing page).
 * Só existe em português (fica dentro de <PortugueseOnly>, ver App.tsx): é feita para buscas brasileiras
 * como "site para advogado" e mostra projetos reais do segmento antes dos planos.
 */
export function NichePage({ slug }: { slug: string }) {
  const niche = nicheBySlug(slug);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = useMessages();
  const promo = isPromoActive(useNow());

  usePageMotion(rootRef, !reduced, noop, niche.slug);
  useSeo(niche.slug as SeoRoute);
  useEffect(() => { window.scrollTo(0, 0); }, [niche.slug]);

  return (
    <div ref={rootRef} className={`pf pj-static ${reduced ? '' : 'pf-motion'}`}>
      <a href="#conteudo" className="pf-skip">{t.nav.skip}</a>
      <JsonLd data={nicheJsonLd(niche, t, promo)} />
      <div data-pf="progress" className="pf-progress" />
      {promo && <PromoBar href={niche.plans === false ? '/criacao-de-sites#planos' : '#planos'} />}
      <div className="pf-rel">
        <SubpageHeader back={t.services.back} current={niche.short} cta={t.services.contact} ctaHref="#contato" langSwitch={false} />
        <main id="conteudo">
          <ServicesHero kicker={niche.kicker} title={niche.title} lead={niche.lead} waHref={buildWhatsAppUrl(niche.wa)} className="nc-h1"
            secondary={niche.plans === false ? ['Ver a loja que eu fiz', '#cases'] : undefined}
          />
          <NicheWhy niche={niche} />
          <NicheCases niche={niche} />
          <NicheChecklist niche={niche} />
          {niche.plans !== false && <ServicesPlans promo={promo} />}
          <ProcessSection />
          <ReviewsSection />
          <ServicesFaq items={niche.faq} />
          <NicheLinks current={niche.slug} />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
