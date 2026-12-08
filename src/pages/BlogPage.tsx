import { useEffect, useRef } from 'react';
import { SubpageHeader } from '@/shared/ui/SubpageHeader';
import { SectionTitle } from '@/shared/ui/SectionTitle';
import { PixelLabel } from '@/shared/ui/PixelLabel';
import { PromoBar } from '@/features/services/components/PromoBar';
import { isPromoActive } from '@/features/services/data';
import { articles } from '@/features/blog/articles';
import { BlogList } from '@/features/blog/components/ArticleView';
import { blogJsonLd } from '@/features/blog/seo';
import { ContactSection } from '@/features/home/sections';
import { usePageMotion } from '@/shared/motion/usePageMotion';
import { useReducedMotion } from '@/shared/hooks/useReducedMotion';
import { useNow } from '@/shared/hooks/useNow';
import { useMessages } from '@/i18n/useMessages';
import { JsonLd } from '@/seo/JsonLd';
import { useSeo } from '@/seo/useSeo';

const noop = () => {};

/** /blog: lista dos guias (só em português). */
export function BlogPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = useMessages();
  const promo = isPromoActive(useNow());

  usePageMotion(rootRef, !reduced, noop, 'blog');
  useSeo('/blog');
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div ref={rootRef} className={`pf pj-static ${reduced ? '' : 'pf-motion'}`}>
      <a href="#conteudo" className="pf-skip">{t.nav.skip}</a>
      <JsonLd data={blogJsonLd(articles)} />
      <div data-pf="progress" className="pf-progress" />
      {promo && <PromoBar href="/criacao-de-sites#planos" />}
      <div className="pf-rel">
        <SubpageHeader back={t.services.back} current="Blog" cta={t.services.contact} ctaHref="#contato" langSwitch={false} />
        <main id="conteudo">
          <section className="pj-hero sv-hero">
            <div className="pj-hero-glow" />
            <div className="pf-hero-grid" />
            <div className="pf-wrap pf-rel">
              <PixelLabel tone="neon">Blog · guias práticos</PixelLabel>
              <SectionTitle as="h1" top="Guias para criar" bottom="um site que vende" className="sv-h1 nc-h1" />
              <p className="pf-lead sv-lead">Quanto custa, como criar, qual formato escolher e como aparecer no Google. Respostas diretas, com exemplos de projetos reais, para você decidir com segurança antes de contratar.</p>
            </div>
          </section>
          <BlogList items={articles} />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
