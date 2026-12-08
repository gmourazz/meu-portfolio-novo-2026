import { useState } from 'react';
import { SectionTitle } from './SectionTitle';
import { AgendarModal } from '../shared/AgendarModal';
import { reviews } from '../../data/portfolio';
import { socials, WA_LINK } from '../../data/contact';

const SKINS: [string, string][] = [['var(--soft)', 'var(--ink)'], ['var(--ink)', '#fff'], ['var(--holo)', 'var(--ink)']];

function ReviewRow({ items, offset, name }: { items: typeof reviews; offset: number; name: string }) {
  return (
    <div data-pf={name} className="pf-reviews-row">
      {[...items, ...items].map((r, k) => {
        const [bg, fg] = SKINS[(k + offset) % 3];
        return (
          <figure key={k} className="pf-review" style={{ background: bg, color: fg }}>
            <blockquote>“{r.q}”</blockquote>
            <figcaption>
              <span><b>{r.n}</b><i> · {r.p}</i></span>
              <span className="pf-stars">★★★★★</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="feedbacks" className="pf-feedbacks">
      <div data-reveal className="pf-head">
        <SectionTitle top="5.0 em" bottom="57+ projetos" />
        <span className="pf-mono">(08) — feedbacks</span>
      </div>
      <div data-pf="reviewsWrap" className="pf-reviews">
        <ReviewRow items={reviews} offset={0} name="reviews" />
        <ReviewRow items={[...reviews].reverse()} offset={1} name="reviews2" />
      </div>
    </section>
  );
}

export function ContactFinale() {
  const [agendarOpen, setAgendarOpen] = useState(false);

  return (
    <section id="contato" className="pf-contato">
      <div className="pf-contato-panel">
        <div className="pf-contato-glow" />
        <div className="pf-contato-inner">
          <span className="pf-mono" style={{ color: 'rgba(255,255,255,.6)' }}>(09) — resposta em até 2h · orçamento grátis</span>
          <SectionTitle top="Vamos" bottom="conversar?" light />
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" data-magnet className="pf-wa">WhatsApp<br />→</a>
          <div className="pf-links">
            {socials.map(s => (
              <a key={s.label} href={s.href} target={s.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" data-magnet>
                {s.href.startsWith('mailto:') ? s.href.slice(7) : `${s.label} ↗`}
              </a>
            ))}
            <button type="button" data-magnet onClick={() => setAgendarOpen(true)}>Agendar reunião ↗</button>
          </div>
        </div>
        <footer className="pf-footer">
          <span>Geovanna Moura — Engenheira de Software</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </footer>
      </div>
      {agendarOpen && <AgendarModal onClose={() => setAgendarOpen(false)} />}
    </section>
  );
}
