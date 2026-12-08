import { Link } from 'react-router';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PixelLabel } from '@/shared/ui/PixelLabel';
import { SectionTitle } from '@/shared/ui/SectionTitle';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import { articleLinks, segmentLinks } from '@/seo/routes';
import type { Article } from '../articles';
import { anchorOf, formatDate } from '../format';
import { RichText } from './RichText';

/** Topo do guia: categoria, título, resumo, autora e data. */
export function ArticleHeader({ article }: { article: Article }) {
  return (
    <header className="pj-hero bl-hero">
      <div className="pj-hero-glow" />
      <div className="pf-hero-grid" />
      <div className="pf-wrap pf-rel bl-narrow">
        <nav className="bl-crumbs" aria-label="Você está em">
          <Link to="/">Início</Link><span aria-hidden>/</span><Link to="/blog">Blog</Link><span aria-hidden>/</span><span>{article.category}</span>
        </nav>
        <PixelLabel tone="neon">{`Guia · ${article.readMin} min de leitura`}</PixelLabel>
        <h1 className="bl-h1">{article.h1}</h1>
        <p className="pf-lead bl-lead">{article.lead}</p>
        <div className="bl-byline">
          <img src="/eu.webp" alt="" width={44} height={44} />
          <div>
            <strong>Geovanna Moura</strong>
            <span>Desenvolvedora web · atualizado em <time dateTime={article.updated}>{formatDate(article.updated)}</time></span>
          </div>
        </div>
      </div>
    </header>
  );
}

/** Corpo do guia: sumário, seções, chamada para o WhatsApp e perguntas frequentes. */
export function ArticleBody({ article }: { article: Article }) {
  const wa = buildWhatsAppUrl(`Oi Geovanna! Li o guia "${article.h1}" no seu site e quero um orçamento.`);
  return (
    <article className="bl-article">
      <div className="pf-wrap bl-narrow">
        <nav className="bl-toc" aria-label="Neste guia">
          <strong>Neste guia</strong>
          <ol>
            {article.sections.map(s => <li key={s.h2}><a href={`#${anchorOf(s.h2)}`}>{s.h2.replace(/^\d+\.\s*/, '')}</a></li>)}
          </ol>
        </nav>

        {article.sections.map(s => (
          <section key={s.h2} id={anchorOf(s.h2)} className="bl-section">
            <h2>{s.h2}</h2>
            {s.body.map((b, i) => typeof b === 'string'
              ? <p key={i}><RichText text={b} /></p>
              : <ul key={i}>{b.map(li => <li key={li}><RichText text={li} /></li>)}</ul>)}
          </section>
        ))}

        <aside className="bl-cta">
          <div>
            <strong>Quer um site que traga clientes?</strong>
            <p>Orçamento grátis e com preço fechado. Atendo todo o Brasil, tudo online.</p>
          </div>
          <div className="bl-cta-actions">
            <a href={wa} target="_blank" rel="noopener noreferrer" data-magnet className="pf-btn-start sv-btn-wa">
              <span>Falar no WhatsApp</span><span><MessageCircle size={20} /></span>
            </a>
            <Link to="/criacao-de-sites" className="pf-btn-ghost">Ver planos</Link>
          </div>
        </aside>

        {article.faq && (
          <section id="perguntas" className="bl-section">
            <h2>Perguntas frequentes</h2>
            <div className="sv-faq">
              {article.faq.map(([q, a]) => (
                <details key={q}>
                  <summary><h3>{q}</h3><span aria-hidden>+</span></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

/** "Leia também" (outros guias) e as páginas por segmento: links internos para o Google e para o visitante. */
export function ArticleLinks({ current }: { current?: string }) {
  return (
    <section className="sv-section">
      <div className="pf-wrap">
        <SectionTitle top="Leia" bottom="também" className="nc-h2" />
        <ul className="bl-cards">
          {articleLinks.filter(l => l.to !== current).map(l => (
            <li key={l.to} data-reveal><Link to={l.to} className="pf-card pf-card--soft bl-card-link">{l.label}<ArrowRight size={18} /></Link></li>
          ))}
        </ul>
        <h3 className="bl-sub">Sites por segmento</h3>
        <ul className="sv-chips">
          {segmentLinks.map(l => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}

/** Lista de guias da página /blog. */
export function BlogList({ items }: { items: Article[] }) {
  return (
    <section className="sv-section bl-list-section">
      <div className="pf-wrap">
        <ul className="bl-list">
          {items.map(a => (
            <li key={a.slug} data-reveal className="pf-card pf-card--soft bl-item">
              <span className="nc-case-cat">{a.category} · {a.readMin} min</span>
              <h2><Link to={a.slug}>{a.h1}</Link></h2>
              <p>{a.lead}</p>
              <span className="nc-case-link" aria-hidden>Ler o guia <ArrowRight size={16} /></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
