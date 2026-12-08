import { Link } from 'react-router';
import { ArrowUpRight, Check } from 'lucide-react';
import { SectionTitle } from '@/shared/ui/SectionTitle';
import { IconTile } from '@/shared/ui/IconTile';
import { projects } from '@/data/projects';
import { articleLinks, segmentLinks } from '@/seo/routes';
import { nicheIcons, type Niche } from '../niches';

/** "Por que ter um site": os ganhos concretos para o segmento. */
export function NicheWhy({ niche }: { niche: Niche }) {
  return (
    <section className="sv-section">
      <div className="pf-wrap">
        <SectionTitle top={niche.why.title[0]} bottom={niche.why.title[1]} className="nc-h2" />
        <ul className="sv-included">
          {niche.why.items.map(([icon, title, desc]) => (
            <li key={title} data-reveal className="pf-card pf-card--soft">
              <IconTile icon={icon} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Projetos reais do segmento, tirados do catálogo (imagem, descrição, link do site no ar e depoimento quando houver). */
export function NicheCases({ niche }: { niche: Niche }) {
  const cases = niche.cases.images
    .map(image => projects.find(p => p.image === image))
    .filter(p => p !== undefined);
  return (
    <section id="cases" className="sv-section">
      <div className="pf-wrap">
        <div className="pf-head">
          <SectionTitle top={niche.cases.title[0]} bottom={niche.cases.title[1]} className="nc-h2" />
          <p className="pf-sub sv-sub">{niche.cases.sub}</p>
        </div>
        <ul className={`nc-cases ${cases.length === 1 ? 'nc-cases--one' : ''}`}>
          {cases.map(p => {
            const quote = p.testimonials[0];
            return (
              <li key={p.image} data-reveal className="pf-card pf-card--soft nc-case">
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="nc-case-shot">
                  <img src={p.image} alt={`Site ${p.title}`} loading="lazy" />
                </a>
                <div className="nc-case-body">
                  <span className="nc-case-cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  {quote && (
                    <blockquote>
                      <p>“{quote.text}”</p>
                      <cite>{quote.author}</cite>
                    </blockquote>
                  )}
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="nc-case-link">
                    Ver o site no ar <ArrowUpRight size={16} />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Lista do que o site do segmento precisa ter. */
export function NicheChecklist({ niche }: { niche: Niche }) {
  return (
    <section className="sv-section">
      <div className="pf-wrap">
        <SectionTitle top={niche.must.title[0]} bottom={niche.must.title[1]} className="nc-h2" />
        <ul className="nc-check">
          {niche.must.items.map(item => (
            <li key={item} data-reveal><span aria-hidden><Check size={16} /></span>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Links para as outras páginas por segmento e para a página geral de criação de sites. */
export function NicheLinks({ current }: { current?: string }) {
  return (
    <section className="sv-section">
      <div className="pf-wrap">
        <SectionTitle top="Também faço" bottom="sites para" className="nc-h2" />
        <ul className="sv-chips">
          {segmentLinks.filter(l => l.to !== current).map(({ to, label }) => {
            const Icon = nicheIcons[to];
            return (
              <li key={to} data-reveal>
                <Link to={to} className="nc-link">{Icon && <Icon size={18} />}{label}</Link>
              </li>
            );
          })}
          <li data-reveal><Link to="/criacao-de-sites" className="nc-link">Criação de sites para qualquer negócio</Link></li>
        </ul>
        <h3 className="bl-sub">Guias para decidir</h3>
        <ul className="sv-chips">
          {articleLinks.map(l => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
