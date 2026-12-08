import { useEffect, useRef } from 'react';
import { SubpageHeader } from '@/shared/ui/SubpageHeader';
import { PromoBar } from '@/features/services/components/PromoBar';
import { ServicesHero } from '@/features/services/components/ServicesHero';
import { ServicesFaq, ServicesIncluded, ServicesNiches, ServicesPlans } from '@/features/services/components/ServicesSections';
import { NicheLinks } from '@/features/services/components/NicheSections';
import { isPromoActive } from '@/features/services/data';
import { servicesJsonLd } from '@/features/services/seo';
import { ContactSection, ProcessSection, ProjectsSection, ReviewsSection } from '@/features/home/sections';
import { usePageMotion } from '@/shared/motion/usePageMotion';
import { useReducedMotion } from '@/shared/hooks/useReducedMotion';
import { useNow } from '@/shared/hooks/useNow';
import { useLang } from '@/i18n/LanguageContext';
import { useMessages } from '@/i18n/useMessages';
import { JsonLd } from '@/seo/JsonLd';
import { useSeo } from '@/seo/useSeo';

const noop = () => {};

/** Página de serviço (/criacao-de-sites): feita para quem busca "criar site", "fazer site" ou "desenvolvedora de sites". */
export function ServicesPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { lang } = useLang();
  const t = useMessages();
  const promo = isPromoActive(useNow());

  usePageMotion(rootRef, !reduced, noop, lang);
  useSeo('/criacao-de-sites');
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div ref={rootRef} className={`pf pj-static ${reduced ? '' : 'pf-motion'}`}>
      <a href="#conteudo" className="pf-skip">{t.nav.skip}</a>
      <JsonLd data={servicesJsonLd(lang, t, promo)} />
      <div data-pf="progress" className="pf-progress" />
      {promo && <PromoBar href="#planos" />}
      <div className="pf-rel">
        <SubpageHeader back={t.services.back} current={t.services.current} cta={t.services.contact} ctaHref="#contato" />
        <main id="conteudo">
          <ServicesHero />
          <ServicesPlans promo={promo} />
          <ServicesIncluded />
          <ServicesNiches />
          <ProjectsSection />
          <ProcessSection />
          <ReviewsSection />
          <ServicesFaq />
          {/* páginas por segmento e guias só existem em português */}
          {lang === 'pt' && <NicheLinks />}
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
