import { useEffect, useRef } from 'react';
import { SubpageHeader } from '@/shared/ui/SubpageHeader';
import { PromoBar } from '@/features/services/components/PromoBar';
import { isPromoActive } from '@/features/services/data';
import { articleBySlug } from '@/features/blog/articles';
import { ArticleBody, ArticleHeader, ArticleLinks } from '@/features/blog/components/ArticleView';
import { articleJsonLd } from '@/features/blog/seo';
import { ContactSection } from '@/features/home/sections';
import { usePageMotion } from '@/shared/motion/usePageMotion';
import { useReducedMotion } from '@/shared/hooks/useReducedMotion';
import { useNow } from '@/shared/hooks/useNow';
import { useMessages } from '@/i18n/useMessages';
import { JsonLd } from '@/seo/JsonLd';
import { useSeo, type SeoRoute } from '@/seo/useSeo';

const noop = () => {};

/** Guia do blog (só em português, dentro de <PortugueseOnly>): responde dúvidas de quem pesquisa antes de contratar um site. */
export function ArticlePage({ slug }: { slug: string }) {
  const article = articleBySlug(slug);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = useMessages();
  const promo = isPromoActive(useNow());

  usePageMotion(rootRef, !reduced, noop, slug);
  useSeo(slug as SeoRoute);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  return (
    <div ref={rootRef} className={`pf pj-static ${reduced ? '' : 'pf-motion'}`}>
      <a href="#conteudo" className="pf-skip">{t.nav.skip}</a>
      <JsonLd data={articleJsonLd(article)} />
      <div data-pf="progress" className="pf-progress" />
      {promo && <PromoBar href="/criacao-de-sites#planos" />}
      <div className="pf-rel">
        <SubpageHeader back={t.services.back} current="Blog" cta={t.services.contact} ctaHref="#contato" langSwitch={false} />
        <main id="conteudo">
          <ArticleHeader article={article} />
          <ArticleBody article={article} />
          <ArticleLinks current={slug} />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
